/**
 * owner-settings.ts — PakSquad owner control (server-side persistence)
 * --------------------------------------------------------------------
 * Owner panel settings (theme, icons, site, pricing, logo) are stored on
 * the server (data/owner-settings.json) so EVERY visitor sees the owner's
 * changes — exactly like the account marketplace listings.
 *
 * Routes:
 *   GET  /api/owner/settings  -> public, current settings (or null)
 *   POST /api/owner/login     -> owner credentials -> JWT
 *   PUT  /api/owner/settings  -> owner only, save settings
 */

import express from "express";
import fs from "fs";
import path from "path";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const DATA_DIR = path.join(__dirname, "..", "data");
const SETTINGS_FILE = path.join(DATA_DIR, "owner-settings.json");

const JWT_SECRET = process.env.JWT_SECRET || "insecure_dev_secret_change_me";
const OWNER_USER = process.env.OWNER_USER || "so bad king";
const OWNER_PASS = process.env.OWNER_PASS || "usman3478";

let settingsCache = null;
let writeQueue = Promise.resolve();

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function loadSettings() {
  if (settingsCache) return settingsCache;
  ensureDir();
  if (!fs.existsSync(SETTINGS_FILE)) {
    settingsCache = null;
    return settingsCache;
  }
  try {
    settingsCache = JSON.parse(fs.readFileSync(SETTINGS_FILE, "utf8"));
  } catch {
    settingsCache = null;
  }
  return settingsCache;
}

function saveSettings(settings) {
  settingsCache = settings;
  ensureDir();
  writeQueue = writeQueue
    .then(() => fs.promises.writeFile(SETTINGS_FILE, JSON.stringify(settings, null, 2), "utf8"))
    .catch((err) => console.error("[owner-settings] failed to save:", err));
  return writeQueue;
}

/** Verify a Bearer token has the owner role, or null. */
export function authOwner(req) {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token) return null;
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    return payload.role === "owner" ? payload : null;
  } catch {
    return null;
  }
}

const router = express.Router();

/** Public: every visitor fetches the current owner settings. */
router.get("/owner/settings", (_req, res) => {
  const s = loadSettings();
  res.json({ settings: s || null });
});

/** Owner login: returns a short-lived owner JWT. */
router.post("/owner/login", (req, res) => {
  const body = req.body || {};
  const u = String(body.username || "").trim().toLowerCase();
  const p = String(body.password || "");
  if (u !== OWNER_USER.toLowerCase() || p !== OWNER_PASS) {
    return res.status(401).json({ error: "Incorrect username or password." });
  }
  const token = jwt.sign({ sub: "owner", role: "owner" }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ token });
});

/** Owner only: persist settings so everyone sees them. */
router.put("/owner/settings", (req, res) => {
  if (!authOwner(req)) return res.status(401).json({ error: "Owner authentication required." });
  const body = req.body || {};
  const settings = body.settings || null;
  saveSettings(settings);
  res.json({ ok: true, settings });
});

export default router;
