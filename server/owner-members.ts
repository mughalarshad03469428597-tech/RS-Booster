/**
 * owner-members.ts — PakSquad member tracking (owner dashboard)
 * ------------------------------------------------------------
 * Tracks what members do on the website (Discord sign-ins, account
 * listings, orders) and exposes an owner-only dashboard so the owner can
 * see every member's details and activity.
 *
 * Routes:
 *   POST /api/orders          -> record an order (logged-in or guest)
 *   GET  /api/owner/members   -> owner only, member dashboard data
 *
 * Data files:
 *   data/orders.json     — every order placed on the site
 *   data/activity.json   — timeline of member actions
 */

import express from "express";
import fs from "fs";
import path from "path";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { findUserById, findUserByUsername, loadUsers, setUserRole } from "./users.js";
import { loadListings } from "./listings.js";
import { authOwner } from "./owner-settings.js";
import { addWalletTransaction, findWalletForUser } from "./wallet.js";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const DATA_DIR = path.join(__dirname, "..", "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const ACTIVITY_FILE = path.join(DATA_DIR, "activity.json");

const JWT_SECRET = process.env.JWT_SECRET || "insecure_dev_secret_change_me";

let ordersCache = null;
let activityCache = null;
let writeQueue = Promise.resolve();

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function loadOrders() {
  if (ordersCache) return ordersCache;
  ensureDir();
  if (!fs.existsSync(ORDERS_FILE)) {
    ordersCache = [];
    persist(ORDERS_FILE, ordersCache);
    return ordersCache;
  }
  try {
    ordersCache = JSON.parse(fs.readFileSync(ORDERS_FILE, "utf8")) || [];
  } catch {
    ordersCache = [];
  }
  return ordersCache;
}

function loadActivity() {
  if (activityCache) return activityCache;
  ensureDir();
  if (!fs.existsSync(ACTIVITY_FILE)) {
    activityCache = [];
    persist(ACTIVITY_FILE, activityCache);
    return activityCache;
  }
  try {
    activityCache = JSON.parse(fs.readFileSync(ACTIVITY_FILE, "utf8")) || [];
  } catch {
    activityCache = [];
  }
  return activityCache;
}

function persist(file, data) {
  writeQueue = writeQueue
    .then(() => fs.promises.writeFile(file, JSON.stringify(data, null, 2), "utf8"))
    .catch((err) => console.error("[members] failed to save:", err));
  return writeQueue;
}

/** Record a member action on the site timeline. */
export function recordActivity(user, action, detail) {
  const all = loadActivity();
  all.unshift({
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    userId: user && user.id ? user.id : null,
    name: user && user.name ? user.name : "PakMember",
    action: action || "action",
    detail: detail || "",
    at: new Date().toISOString(),
  });
  if (all.length > 5000) all.length = 5000;
  activityCache = all;
  persist(ACTIVITY_FILE, all);
}

/** Resolve the logged-in user from a Bearer token, or null. */
function authUser(req) {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token) return null;
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    return findUserById(payload.sub);
  } catch {
    return null;
  }
}

const router = express.Router();

/** Map an order's items to one of: accounts | gold | boosting. */
function orderCategory(items) {
  let cat = "boosting";
  (Array.isArray(items) ? items : []).forEach((i) => {
    const id = String(i.id || "");
    const name = String(i.name || "").toLowerCase();
    if (id.startsWith("gold-") || name.includes("gold") || name === "gp") cat = "gold";
    else if (id.startsWith("acc-") || name.includes("account")) cat = "accounts";
  });
  return cat;
}

/** Record an order from the checkout flow (works for guests too). */
router.post("/orders", (req, res) => {
  const me = authUser(req);
  const body = req.body || {};
  const order = {
    id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    userId: me ? me.id : null,
    name: String(body.name || (me && me.name) || "PakMember"),
    email: String(body.email || ""),
    items: Array.isArray(body.items) ? body.items : [],
    total: Number(body.total) || 0,
    discountPct: Number(body.discountPct) || 0,
    category: orderCategory(body.items),
    status: String(body.status || "pending"),
    createdAt: new Date().toISOString(),
  };
  const all = loadOrders();
  all.unshift(order);
  ordersCache = all;
  persist(ORDERS_FILE, all);
  if (me) {
    recordActivity(me, "order", `Placed an order worth $${order.total.toFixed(2)}`);
    addWalletTransaction(me.id, me.name, "spend", order.total, `Order ${order.id}`);
  } else {
    recordActivity(null, "order", `Guest "${order.name}" placed an order worth $${order.total.toFixed(2)}`);
  }
  res.status(201).json({ order });
});

/** Logged-in user: their own order history. */
router.get("/orders", (req, res) => {
  const me = authUser(req);
  if (!me) return res.status(401).json({ error: "Login required." });
  const orders = loadOrders().filter((o) => o.userId === me.id);
  res.json({ total: orders.length, orders });
});

/** Logged-in user: clear (delete) their own order history. */
router.delete("/orders", (req, res) => {
  const me = authUser(req);
  if (!me) return res.status(401).json({ error: "Login required." });
  const all = loadOrders().filter((o) => o.userId !== me.id);
  ordersCache = all;
  persist(ORDERS_FILE, all);
  recordActivity(me, "history", "Cleared their own order history");
  res.json({ ok: true, total: all.length });
});

/** Owner only: every order on the site (newest first). */
router.get("/owner/orders", (req, res) => {
  if (!authOwner(req)) return res.status(401).json({ error: "Owner authentication required." });
  const orders = loadOrders();
  res.json({ total: orders.length, orders });
});

/** Owner only: wipe the entire order history. */
router.post("/owner/orders/clear", (req, res) => {
  if (!authOwner(req)) return res.status(401).json({ error: "Owner authentication required." });
  ordersCache = [];
  persist(ORDERS_FILE, []);
  recordActivity(null, "history", "Owner cleared the entire order history");
  res.json({ ok: true, total: 0 });
});

/** Owner only: mark an order as completed. */
router.post("/owner/orders/complete", (req, res) => {
  if (!authOwner(req)) return res.status(401).json({ error: "Owner authentication required." });
  const orderId = String((req.body || {}).orderId || "");
  const all = loadOrders();
  const order = all.find((o) => o.id === orderId);
  if (!order) return res.status(404).json({ error: "Order not found." });
  order.status = "completed";
  ordersCache = all;
  persist(ORDERS_FILE, all);
  recordActivity(null, "order", `Order ${order.id} marked as completed`);
  res.json({ ok: true, order });
});

/** Owner only: add credit / USDT to a member's website wallet.
 *  Body: { username: string, amount: number, note?: string }
 *  The amount is added to the matching user's wallet balance. */
router.post("/owner/credit", (req, res) => {
  if (!authOwner(req)) return res.status(401).json({ error: "Owner authentication required." });
  const body = req.body || {};
  const username = String(body.username || "").trim();
  const amount = Math.round(Number(body.amount) * 100) / 100;
  if (!username) return res.status(400).json({ error: "Username is required." });
  if (!amount || amount <= 0) return res.status(400).json({ error: "Amount must be greater than 0." });

  const user = findUserByUsername(username);
  if (!user) return res.status(404).json({ error: `No member found matching "${username}".` });

  const wallet = addWalletTransaction(user.id, user.name || "PakMember", "credit", amount, String(body.note || "Credit added by owner"));
  if (!wallet) return res.status(500).json({ error: "Could not update the wallet." });

  recordActivity(null, "credit", `Added $${amount.toFixed(2)} credit to ${user.name || user.discordUsername || username}`);
  res.json({
    ok: true,
    user: { id: user.id, name: user.name, discordUsername: user.discordUsername, email: user.email },
    amount,
    balance: Math.round(wallet.balance * 100) / 100,
  });
});

/** Owner only: remove credit / USDT from a member's website wallet.
 *  Body: { username: string, amount: number, note?: string }
 *  Can only remove what the member actually has in their wallet. */
router.post("/owner/credit/remove", (req, res) => {
  if (!authOwner(req)) return res.status(401).json({ error: "Owner authentication required." });
  const body = req.body || {};
  const username = String(body.username || "").trim();
  const amount = Math.round(Number(body.amount) * 100) / 100;
  if (!username) return res.status(400).json({ error: "Username is required." });
  if (!amount || amount <= 0) return res.status(400).json({ error: "Amount must be greater than 0." });

  const user = findUserByUsername(username);
  if (!user) return res.status(404).json({ error: `No member found matching "${username}".` });

  const wallet = findWalletForUser(user.id);
  if (!wallet) return res.status(404).json({ error: "This member has no wallet yet." });
  const current = Math.round((wallet.balance || 0) * 100) / 100;
  if (current < amount) {
    return res.status(400).json({ error: `Insufficient balance. Member has only $${current.toFixed(2)}.` });
  }

  const updated = addWalletTransaction(user.id, user.name || "PakMember", "deduct", amount, String(body.note || "Credit removed by owner"));
  if (!updated) return res.status(500).json({ error: "Could not update the wallet." });

  recordActivity(null, "credit", `Removed $${amount.toFixed(2)} credit from ${user.name || user.discordUsername || username}`);
  res.json({
    ok: true,
    user: { id: user.id, name: user.name, discordUsername: user.discordUsername, email: user.email },
    amount,
    balance: Math.round(updated.balance * 100) / 100,
  });
});

/** Owner only: refund a cancelled / uncompleted order back to the member's wallet.
 *  Body: { orderId: string }
 *  Only works once per order — the order is marked as "refunded". */
router.post("/owner/refund", (req, res) => {
  if (!authOwner(req)) return res.status(401).json({ error: "Owner authentication required." });
  const orderId = String((req.body || {}).orderId || "");
  const all = loadOrders();
  const order = all.find((o) => o.id === orderId) || all.find((o) => o.id.endsWith(orderId));
  if (!order) return res.status(404).json({ error: "Order not found." });
  if (order.status === "refunded") return res.status(400).json({ error: "Order has already been refunded." });
  if (!order.userId) return res.status(400).json({ error: "Guest orders have no wallet to refund into." });
  if (!(Number(order.total) > 0)) return res.status(400).json({ error: "Order total is zero — nothing to refund." });

  const user = findUserById(order.userId);
  if (!user) return res.status(404).json({ error: "The member who placed this order no longer exists." });

  const wallet = addWalletTransaction(order.userId, user.name || "PakMember", "credit", order.total, `Refund for order ${order.id} (${String(order.status || "pending")})`);
  if (!wallet) return res.status(500).json({ error: "Could not update the wallet." });

  order.status = "refunded";
  order.refundedAt = new Date().toISOString();
  ordersCache = all;
  persist(ORDERS_FILE, all);

  recordActivity(null, "refund", `Refunded $${(Number(order.total) || 0).toFixed(2)} for order ${order.id} to ${user.name || user.discordUsername}`);
  res.json({
    ok: true,
    order,
    refunded: Math.round(Number(order.total) * 100) / 100,
    balance: Math.round(wallet.balance * 100) / 100,
  });
});

/** Owner only: aggregated member dashboard. */
router.get("/owner/members", (req, res) => {
  if (!authOwner(req)) return res.status(401).json({ error: "Owner authentication required." });

  const users = loadUsers();
  const listings = loadListings();
  const orders = loadOrders();
  const activity = loadActivity();

  const members = users.map((u) => {
    const myListings = listings.filter((l) => l.sellerId === u.id);
    const myOrders = orders.filter((o) => o.userId === u.id);
    const acts = activity.filter((a) => a.userId === u.id).slice(0, 20);
    return {
      id: u.id,
      name: u.name || "PakMember",
      discordUsername: u.discordUsername || null,
      avatarUrl: u.avatarUrl || null,
      email: u.email || null,
      joinedAt: u.createdAt || null,
      listings: myListings.length,
      listingValue: myListings.reduce((s, l) => s + (Number(l.price) || 0), 0),
      orders: myOrders.length,
      orderValue: myOrders.reduce((s, o) => s + (Number(o.total) || 0), 0),
      activity: acts,
    };
  });

  const guestOrders = orders.filter((o) => !o.userId);
  const recentActivity = activity.slice(0, 60);

  res.json({ members, guestOrders, recentActivity });
});

/** Owner only: list every user with their role so staff can be promoted. */
router.get("/owner/staff", (req, res) => {
  if (!authOwner(req)) return res.status(401).json({ error: "Owner authentication required." });
  const users = loadUsers().map((u) => ({
    id: u.id,
    name: u.name || "PakMember",
    discordUsername: u.discordUsername || null,
    email: u.email || null,
    avatarUrl: u.avatarUrl || null,
    role: u.role || "user",
    joinedAt: u.createdAt || null,
  }));
  res.json({ total: users.length, users });
});

/** Owner only: make a member staff (or remove staff).
 *  Body: { userId: string, action: "add" | "remove" } */
router.post("/owner/staff", (req, res) => {
  if (!authOwner(req)) return res.status(401).json({ error: "Owner authentication required." });
  const body = req.body || {};
  const userId = String(body.userId || "");
  const action = String(body.action || "add");
  const user = setUserRole(userId, action === "remove" ? "user" : "staff");
  if (!user) return res.status(404).json({ error: "User not found." });
  recordActivity(null, "staff", action === "remove" ? `Removed ${user.name || user.discordUsername} from staff` : `Promoted ${user.name || user.discordUsername} to staff`);
  res.json({ ok: true, user: { id: user.id, name: user.name, role: user.role } });
});

export default router;
