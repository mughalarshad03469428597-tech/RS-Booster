/**
 * wallet.ts — PakSquad member wallet (server-side persistence)
 * -----------------------------------------------------------
 * Every logged-in member has a wallet with an available balance, total
 * spend and a transaction history. Balances are stored per-user in
 * data/wallets.json so they survive restarts and are the same for every
 * visitor.
 *
 * Routes:
 *   GET /api/wallet -> logged-in user's wallet (or 401 for guests)
 *
 * Data file:
 *   data/wallets.json — array of { userId, name, balance, totalSpent, transactions[] }
 */

import express from "express";
import fs from "fs";
import path from "path";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { findUserById, findUserByUsername } from "./users.js";
import { authOwner } from "./owner-settings.js";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const DATA_DIR = path.join(__dirname, "..", "data");
const WALLETS_FILE = path.join(DATA_DIR, "wallets.json");

const JWT_SECRET = process.env.JWT_SECRET || "insecure_dev_secret_change_me";

let walletsCache = null;
let writeQueue = Promise.resolve();

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function persist(data) {
  writeQueue = writeQueue
    .then(() => fs.promises.writeFile(WALLETS_FILE, JSON.stringify(data, null, 2), "utf8"))
    .catch((err) => console.error("[wallet] failed to save:", err));
  return writeQueue;
}

function loadWallets() {
  if (walletsCache) return walletsCache;
  ensureDir();
  if (!fs.existsSync(WALLETS_FILE)) {
    walletsCache = [];
    persist(walletsCache);
    return walletsCache;
  }
  try {
    walletsCache = JSON.parse(fs.readFileSync(WALLETS_FILE, "utf8")) || [];
  } catch {
    walletsCache = [];
  }
  return walletsCache;
}

function findWallet(userId) {
  return loadWallets().find((w) => w.userId === userId) || null;
}

/** Read-only lookup: the member's wallet, or null if they never had one. */
export function findWalletForUser(userId) {
  return findWallet(userId);
}

function getOrCreateWallet(user) {
  let wallet = findWallet(user.id);
  if (!wallet) {
    wallet = {
      userId: user.id,
      name: user.name || "PakMember",
      balance: 0,
      totalSpent: 0,
      transactions: [],
    };
    loadWallets().push(wallet);
  }
  return wallet;
}

function saveWallets() {
  persist(loadWallets());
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

/** Add a transaction to a member's wallet.
 *  type: "credit" (money in), "spend" (money out, adds to total spent)
 *        or "deduct" (owner removal — money out, not counted as spent).
 *  Returns the updated wallet or null. */
export function addWalletTransaction(userId, name, type, amount, desc) {
  const user = findUserById(userId);
  if (!user) return null;
  const wallet = getOrCreateWallet(user);
  if (!wallet) return null;
  const value = Math.round(Number(amount) * 100) / 100 || 0;
  const txnType = type === "credit" ? "credit" : (type === "deduct" ? "deduct" : "spend");
  wallet.name = name || wallet.name;
  wallet.transactions.unshift({
    id: `txn-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    type: txnType,
    amount: Math.abs(value),
    desc: String(desc || ""),
    at: new Date().toISOString(),
  });
  if (wallet.transactions.length > 200) wallet.transactions.length = 200;
  if (txnType === "credit") {
    wallet.balance += value;
  } else if (txnType === "deduct") {
    wallet.balance -= value;
  } else {
    wallet.balance -= value;
    wallet.totalSpent += value;
  }
  saveWallets();
  return wallet;
}

const router = express.Router();

router.get("/wallet", (req, res) => {
  const me = authUser(req);
  if (!me) return res.status(401).json({ error: "Login required." });
  const wallet = getOrCreateWallet(me);
  const txns = wallet.transactions.slice(0, 20);
  res.json({
    balance: Math.round(wallet.balance * 100) / 100,
    totalSpent: Math.round(wallet.totalSpent * 100) / 100,
    transactions: txns,
  });
});

/** Owner only: look up any member's wallet balance by username/email. */
router.get("/owner/wallet", (req, res) => {
  if (!authOwner(req)) return res.status(401).json({ error: "Owner authentication required." });
  const username = String(req.query.username || "").trim();
  if (!username) return res.status(400).json({ error: "Username is required." });
  const user = findUserByUsername(username);
  if (!user) return res.status(404).json({ error: `No member found matching "${username}".` });
  const wallet = findWallet(user.id);
  res.json({
    ok: true,
    user: { id: user.id, name: user.name, discordUsername: user.discordUsername, email: user.email },
    balance: Math.round((wallet ? wallet.balance : 0) * 100) / 100,
    totalSpent: Math.round((wallet ? wallet.totalSpent : 0) * 100) / 100,
  });
});

export default router;
