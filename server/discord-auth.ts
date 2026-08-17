/**
 * discord-auth.ts — Discord OAuth2 login routes
 * --------------------------------------------
 * Flow:
 *   1. GET /api/auth/discord      -> redirect user to Discord consent screen
 *   2. GET /api/auth/discord/callback?code=...&state=...
 *        -> exchange code for access token
 *        -> fetch user profile (id, username, email, avatar)
 *        -> find-or-create / link user in the store
 *        -> sign a JWT
 *        -> redirect back to the frontend with ?token=JWT
 *   3. GET /api/auth/me           -> returns the logged-in user for a valid JWT
 */

import express from "express";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import dotenv from "dotenv";
import {
  findUserByDiscordId,
  findUserByEmail,
  createUser,
  linkDiscordToUser,
  findUserById,
} from "./users.js";
import { recordActivity } from "./owner-members.js";

dotenv.config();

const router = express.Router();

// ---------------------------------------------------------------
// Config (all from .env — never hardcode secrets)
// ---------------------------------------------------------------
const CLIENT_ID = process.env.DISCORD_CLIENT_ID;
const CLIENT_SECRET = process.env.DISCORD_CLIENT_SECRET;
// Redirect URI must EXACTLY match what you registered in the Discord
// Developer Portal: Applications -> OAuth2 -> Redirects.
const REDIRECT_URI = process.env.DISCORD_REDIRECT_URI;
const JWT_SECRET = process.env.JWT_SECRET || "insecure_dev_secret_change_me";
const JWT_EXPIRES = process.env.JWT_EXPIRES || "7d";

const DISCORD_OAUTH_URL = "https://discord.com/oauth2/authorize";
const DISCORD_TOKEN_URL = "https://discord.com/api/oauth2/token";
const DISCORD_API_URL = "https://discord.com/api/users/@me";

// Scopes: identify (id/username/avatar) + email.
const SCOPES = "identify email";

// Simple in-memory state store for CSRF protection.
const stateStore = new Map();

// ---------------------------------------------------------------
// Step 1 — Start the OAuth flow
// ---------------------------------------------------------------
router.get("/discord", (req, res) => {
  // If the app has no Discord config yet, tell the owner clearly.
  if (!CLIENT_ID || !REDIRECT_URI) {
    return res.status(500).send("Discord OAuth is not configured. Check your .env file.");
  }

  // Generate a random state token to prevent CSRF, remember it 10 minutes.
  const state = crypto.randomBytes(16).toString("hex");
  stateStore.set(state, Date.now());

  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    redirect_uri: REDIRECT_URI,
    response_type: "code",
    scope: SCOPES,
    state,
  });

  res.redirect(`${DISCORD_OAUTH_URL}?${params.toString()}`);
});

// ---------------------------------------------------------------
// Step 2 — Callback after Discord consent
// ---------------------------------------------------------------
router.get("/discord/callback", async (req, res) => {
  const { code, state, error } = req.query;

  // Discord sends ?error=access_denied when the user cancels.
  if (error) {
    return res.redirect(`/pages/login.html?error=${encodeURIComponent(error)}`);
  }
  if (!code) {
    return res.redirect("/pages/login.html?error=missing_code");
  }

  // Validate state token (CSRF protection).
  if (!state || !stateStore.has(state)) {
    return res.redirect("/pages/login.html?error=invalid_state");
  }
  if (Date.now() - stateStore.get(state) > 10 * 60 * 1000) {
    stateStore.delete(state);
    return res.redirect("/pages/login.html?error=state_expired");
  }
  stateStore.delete(state);

  try {
    // 1) Exchange the authorization code for an access token.
    const tokenRes = await fetch(DISCORD_TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        grant_type: "authorization_code",
        code,
        redirect_uri: REDIRECT_URI,
      }),
    });

    const tokenData = await tokenRes.json();
    if (!tokenRes.ok || !tokenData.access_token) {
      console.error("[discord] token exchange failed:", tokenData);
      return res.redirect("/pages/login.html?error=token_exchange_failed");
    }

    // 2) Fetch the user's profile with the access token.
    const userRes = await fetch(DISCORD_API_URL, {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const profile = await userRes.json();
    if (!userRes.ok || !profile.id) {
      console.error("[discord] profile fetch failed:", profile);
      return res.redirect("/pages/login.html?error=profile_fetch_failed");
    }

    // 3) Find or create the user in our store.
    let user = findUserByDiscordId(profile.id);

    if (!user) {
      // No Discord-linked user. Try to match by email so we link the account.
      const byEmail = findUserByEmail(profile.email);
      if (byEmail) {
        user = linkDiscordToUser(byEmail, profile);
      } else {
        // Brand new user — create the account.
        user = createUser(profile);
      }
    }

    // Track the sign-in on the member activity timeline (owner dashboard).
    recordActivity(user, "login", "Signed in via Discord");

    // 4) Sign a JWT and hand it to the frontend.
    const token = jwt.sign(
      {
        sub: user.id,
        discordId: user.discordId,
        name: user.name,
        email: user.email || null,
        role: user.role || "user",
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES }
    );

    // 5) Redirect back to the login page with the token in the URL.
    //    The frontend stores it in localStorage and updates the header chip.
    res.redirect(`/pages/login.html?token=${encodeURIComponent(token)}`);
  } catch (err) {
    console.error("[discord] callback error:", err);
    res.redirect("/pages/login.html?error=server_error");
  }
});

// ---------------------------------------------------------------
// Step 3 — Get the current user from a JWT (Authorization: Bearer)
// ---------------------------------------------------------------
router.get("/me", (req, res) => {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ error: "No token provided" });

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = findUserById(payload.sub);
    if (!user) return res.status(401).json({ error: "User not found" });
    res.json({
      id: user.id,
      name: user.name,
      email: user.email || null,
      avatarUrl: user.avatarUrl || null,
      role: user.role || "user",
      discordUsername: user.discordUsername || null,
    });
  } catch {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
});

export default router;
