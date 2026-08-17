/**
 * reviews.ts — PakSquad customer reviews (server-side persistence)
 * -------------------------------------------------------------------
 * Only Discord-logged-in customers (valid user JWT) can submit a review.
 * Reviews live in data/reviews.json so they survive restarts.
 *
 * Routes:
 *   GET  /api/reviews       -> public: list of all reviews (newest first)
 *   POST /api/reviews       -> Discord-logged-in user: submit a review
 *                              body: { stars: 1-5, text, category }
 */

import express from "express";
import fs from "fs";
import path from "path";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { findUserById } from "./users.js";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const DATA_DIR = path.join(__dirname, "..", "data");
const REVIEWS_FILE = path.join(DATA_DIR, "reviews.json");

const JWT_SECRET = process.env.JWT_SECRET || "insecure_dev_secret_change_me";

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function persist(data) {
  ensureDir();
  fs.writeFileSync(REVIEWS_FILE, JSON.stringify(data, null, 2));
}

function loadReviews() {
  ensureDir();
  try {
    return JSON.parse(fs.readFileSync(REVIEWS_FILE, "utf8")) || [];
  } catch {
    return [];
  }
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

/** Public: list all reviews, newest first. */
router.get("/reviews", (req, res) => {
  const list = loadReviews().sort((a, b) => new Date(b.at) - new Date(a.at));
  res.json({ total: list.length, reviews: list });
});

/** Discord-logged-in user: submit a review. */
router.post("/reviews", (req, res) => {
  const me = authUser(req);
  if (!me) return res.status(401).json({ error: "Discord login required to leave a review." });

  const body = req.body || {};
  const stars = parseInt(body.stars, 10);
  if (!(stars >= 1 && stars <= 5)) {
    return res.status(400).json({ error: "Pick a rating between 1 and 5 stars." });
  }
  const text = String(body.text || "").trim().slice(0, 1000);
  if (!text) return res.status(400).json({ error: "Review text cannot be empty." });
  const category = String(body.category || "Services").trim().slice(0, 40) || "Services";

  const review = {
    id: `rv-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    userId: me.id,
    name: me.name || me.discordUsername || "Customer",
    avatarUrl: me.avatarUrl || null,
    stars,
    category,
    text,
    at: new Date().toISOString(),
  };

  const list = loadReviews();
  list.push(review);
  persist(list);

  res.status(201).json({ ok: true, review });
});

export default router;
