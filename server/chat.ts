/**
 * chat.ts — PakSquad customer ↔ staff chat (server-side persistence)
 * -------------------------------------------------------------------
 * Logged-in customers can send messages to staff, and staff (users whose
 * role is "staff") can reply. Every customer has their own thread keyed by
 * their userId. Messages live in data/chats.json so they survive restarts.
 *
 * Routes (all require a valid user JWT):
 *   GET  /api/chat                  -> my own thread messages (customer)
 *   POST /api/chat                  -> send a message to staff (customer)
 *   GET  /api/chat/staff            -> staff: list of customer threads
 *   GET  /api/chat/staff/:threadId  -> staff: messages of one thread
 *   POST /api/chat/staff/:threadId  -> staff: reply to a customer
 */

import express from "express";
import fs from "fs";
import path from "path";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { findUserById } from "./users.js";
import { recordActivity } from "./owner-members.js";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const DATA_DIR = path.join(__dirname, "..", "data");
const CHATS_FILE = path.join(DATA_DIR, "chats.json");

const JWT_SECRET = process.env.JWT_SECRET || "insecure_dev_secret_change_me";

let chatsCache = null;
let writeQueue = Promise.resolve();

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function persist(data) {
  writeQueue = writeQueue
    .then(() => fs.promises.writeFile(CHATS_FILE, JSON.stringify(data, null, 2), "utf8"))
    .catch((err) => console.error("[chat] failed to save:", err));
  return writeQueue;
}

function loadChats() {
  if (chatsCache) return chatsCache;
  ensureDir();
  if (!fs.existsSync(CHATS_FILE)) {
    chatsCache = [];
    persist(chatsCache);
    return chatsCache;
  }
  try {
    chatsCache = JSON.parse(fs.readFileSync(CHATS_FILE, "utf8")) || [];
  } catch {
    chatsCache = [];
  }
  return chatsCache;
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

/** A user is staff when their stored role is "staff". */
function isStaff(user) {
  return Boolean(user && user.role === "staff");
}

function pushMessage({ threadId, userId, name, senderRole, text }) {
  const all = loadChats();
  const msg = {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    threadId,
    userId,
    name,
    senderRole: senderRole === "staff" ? "staff" : "user",
    text: String(text || "").slice(0, 1000),
    at: new Date().toISOString(),
  };
  all.push(msg);
  if (all.length > 20000) all.splice(0, all.length - 20000);
  chatsCache = all;
  persist(all);
  return msg;
}

const router = express.Router();

/** Customer: my own thread. */
router.get("/chat", (req, res) => {
  const me = authUser(req);
  if (!me) return res.status(401).json({ error: "Login required." });
  const msgs = loadChats().filter((m) => m.threadId === me.id);
  const lastUser = msgs.reduce((last, m) => (m.senderRole === "user" ? m : last), null);
  const unread = msgs.filter((m) => m.senderRole === "staff" && (!lastUser || new Date(m.at) > new Date(lastUser.at))).length;
  res.json({ threadId: me.id, unread, messages: msgs });
});

/** Customer: send a message to staff. */
router.post("/chat", (req, res) => {
  const me = authUser(req);
  if (!me) return res.status(401).json({ error: "Login required." });
  const text = String((req.body || {}).text || "").trim();
  if (!text) return res.status(400).json({ error: "Message cannot be empty." });
  const msg = pushMessage({ threadId: me.id, userId: me.id, name: me.name || "PakMember", senderRole: "user", text });
  recordActivity(me, "chat", "Sent a message to staff");
  res.status(201).json({ ok: true, message: msg });
});

/** Staff: list all customer threads with last message + unread counts. */
router.get("/chat/staff", (req, res) => {
  const me = authUser(req);
  if (!me || !isStaff(me)) return res.status(403).json({ error: "Staff access required." });
  const msgs = loadChats();
  const threads = {};
  msgs.forEach((m) => {
    if (!threads[m.threadId]) threads[m.threadId] = [];
    threads[m.threadId].push(m);
  });
  const list = Object.keys(threads).map((threadId) => {
    const ms = threads[threadId];
    const customer = ms.find((m) => m.senderRole === "user");
    const last = ms[ms.length - 1];
    const lastStaffIdx = ms.reduce((idx, m, i) => (m.senderRole === "staff" ? i : idx), -1);
    const unread = ms.length - 1 - lastStaffIdx;
    return {
      threadId,
      customerName: customer ? customer.name : "Customer",
      lastText: last ? last.text : "",
      lastAt: last ? last.at : null,
      lastFrom: last ? last.senderRole : null,
      unread: Math.max(0, unread),
    };
  });
  list.sort((a, b) => (b.lastAt || "").localeCompare(a.lastAt || ""));
  const totalUnread = list.reduce((s, t) => s + t.unread, 0);
  res.json({ totalUnread, threads: list });
});

/** Staff: messages of one customer thread. */
router.get("/chat/staff/:threadId", (req, res) => {
  const me = authUser(req);
  if (!me || !isStaff(me)) return res.status(403).json({ error: "Staff access required." });
  const msgs = loadChats().filter((m) => m.threadId === req.params.threadId);
  res.json({ threadId: req.params.threadId, messages: msgs });
});

/** Staff: reply to a customer. */
router.post("/chat/staff/:threadId", (req, res) => {
  const me = authUser(req);
  if (!me || !isStaff(me)) return res.status(403).json({ error: "Staff access required." });
  const threadId = String(req.params.threadId || "");
  const text = String((req.body || {}).text || "").trim();
  if (!text) return res.status(400).json({ error: "Message cannot be empty." });
  const msg = pushMessage({ threadId, userId: me.id, name: me.name || "Staff", senderRole: "staff", text });
  recordActivity(me, "chat", `Replied to customer ${threadId}`);
  res.status(201).json({ ok: true, message: msg });
});

export default router;
