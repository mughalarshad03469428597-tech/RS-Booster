/**
 * listings.ts — PakSquad account marketplace (server-side persistence)
 * --------------------------------------------------------------------
 * Listings are stored on the server (data/listings.json) so every user
 * sees them, not just the browser that created them. Images are saved as
 * files under data/uploads/ and referenced by URL.
 *
 * Auth: requests must carry a valid JWT (Authorization: Bearer <token>).
 * The seller's Discord username is read from the token, never trusted
 * from the client.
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
const LISTINGS_FILE = path.join(DATA_DIR, "listings.json");
const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

const JWT_SECRET = process.env.JWT_SECRET || "insecure_dev_secret_change_me";

let listingsCache = null;
let writeQueue = Promise.resolve();

function ensureDirs() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

export function loadListings() {
  if (listingsCache) return listingsCache;
  ensureDirs();
  if (!fs.existsSync(LISTINGS_FILE)) {
    listingsCache = [];
    saveListings(listingsCache);
    return listingsCache;
  }
  try {
    listingsCache = JSON.parse(fs.readFileSync(LISTINGS_FILE, "utf8"));
  } catch {
    listingsCache = [];
  }
  return listingsCache;
}

export function saveListings(list) {
  ensureDirs();
  writeQueue = writeQueue
    .then(() => fs.promises.writeFile(LISTINGS_FILE, JSON.stringify(list, null, 2), "utf8"))
    .catch((err) => console.error("[listings] failed to save:", err));
  return writeQueue;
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

/** Public: list all visible listings (every user sees these). */
router.get("/listings", (req, res) => {
  const me = authUser(req);
  const all = loadListings();
  const list = all.filter((l) => l.visible || (me && l.sellerId === me.id));
  // Newest first.
  list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json({ listings: list });
});

/** Create a listing (logged-in user only). */
router.post("/listings", async (req, res) => {
  const me = authUser(req);
  if (!me) return res.status(401).json({ error: "You must be logged in to list an account." });

  const body = req.body || {};
  const rsn = String(body.rsn || "").trim();
  const price = Number(body.price);
  if (!rsn) return res.status(400).json({ error: "Account name is required." });
  if (!price || price <= 0) return res.status(400).json({ error: "A valid price is required." });

  // Persist base64 images as files so listings.json stays small.
  const imageUrls = [];
  const rawImages = Array.isArray(body.images) ? body.images : [];
  for (let i = 0; i < rawImages.length; i++) {
    const data = String(rawImages[i] || "");
    const m = data.match(/^data:image\/([a-zA-Z+]+);base64,(.+)$/);
    if (!m) continue;
    const ext = m[1].toLowerCase() === "png" ? "png" : "jpg";
    const fname = `listing_${Date.now()}_${i}.${ext}`;
    const fpath = path.join(UPLOADS_DIR, fname);
    try {
      await fs.promises.writeFile(fpath, Buffer.from(m[2], "base64"));
      imageUrls.push(`/data/uploads/${fname}`);
    } catch (err) {
      console.error("[listings] image save failed:", err);
    }
  }

  const listing = {
    id: `acc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    rsn,
    name: rsn,
    price,
    sellerId: me.id,
    sellerName: me.name || "PakMember",
    sellerDiscord: me.discordUsername || me.name || "PakMember",
    questCape: Boolean(body.questCape),
    qp: Number(body.qp) || null,
    diaryCape: Boolean(body.diaryCape),
    diaryDetail: String(body.diaryDetail || ""),
    kits: String(body.kits || ""),
    untradeables: String(body.untradeables || ""),
    jagex: Boolean(body.jagex),
    offence: Boolean(body.offence),
    offenceDetail: String(body.offenceDetail || ""),
    visible: body.visible !== false,
    images: imageUrls,
    createdAt: new Date().toISOString(),
  };

  const all = loadListings();
  all.unshift(listing);
  saveListings(all);
  recordActivity(me, "listing", `Listed account "${rsn}" for $${price.toFixed(2)}`);
  res.status(201).json({ listing });
});

/** Toggle visibility (owner only). */
router.patch("/listings/:id", (req, res) => {
  const me = authUser(req);
  if (!me) return res.status(401).json({ error: "You must be logged in." });

  const all = loadListings();
  const idx = all.findIndex((l) => l.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Listing not found." });
  if (all[idx].sellerId !== me.id) return res.status(403).json({ error: "Not your listing." });

  if (typeof req.body.visible === "boolean") all[idx].visible = req.body.visible;
  saveListings(all);
  res.json({ listing: all[idx] });
});

/** Remove a listing (owner only). */
router.delete("/listings/:id", (req, res) => {
  const me = authUser(req);
  if (!me) return res.status(401).json({ error: "You must be logged in." });

  const all = loadListings();
  const idx = all.findIndex((l) => l.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Listing not found." });
  if (all[idx].sellerId !== me.id) return res.status(403).json({ error: "Not your listing." });

  // Best-effort cleanup of image files.
  (all[idx].images || []).forEach((url) => {
    const fname = path.basename(url);
    const fpath = path.join(UPLOADS_DIR, fname);
    if (fs.existsSync(fpath)) {
      fs.promises.unlink(fpath).catch(() => {});
    }
  });

  all.splice(idx, 1);
  saveListings(all);
  res.json({ ok: true });
});

export default router;
