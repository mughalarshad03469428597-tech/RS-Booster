/**
 * discord-tickets.ts — auto-create a Discord ticket after checkout
 * ----------------------------------------------------------------
 * When a customer places an order on the site, the frontend calls
 * POST /api/discord/ticket. This module:
 *   1. resolves the customer's Discord user id (from JWT discordId, or by
 *      searching the guild member list for their Discord username)
 *   2. creates a private text channel inside the ticket category
 *   3. grants access to market staff + the customer
 *   4. posts an embed with the full order details
 *
 * Requires these .env vars:
 *   BOT_TOKEN            - PakSquad bot token (same as the KING bot)
 *   GUILD_ID             - PakSquad Discord server id
 *   TICKET_CATEGORY_ID   - category that tickets are created under
 *   ROLE_OWNER_ID, ROLE_MODERATOR_ID, ROLE_STAFF_ID
 *   DISCORD_INVITE       - invite code so customers can join the server
 */

import express from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { findUserById } from "./users.js";

dotenv.config();

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || "insecure_dev_secret_change_me";
const API = "https://discord.com/api/v10";

const BOT_TOKEN = process.env.BOT_TOKEN || "";
const GUILD_ID = process.env.GUILD_ID || "";
const CATEGORY_ID = process.env.TICKET_CATEGORY_ID || "";
const STAFF_ROLES = [
  process.env.ROLE_OWNER_ID,
  process.env.ROLE_MODERATOR_ID,
  process.env.ROLE_STAFF_ID,
].filter(Boolean);
const INVITE = process.env.DISCORD_INVITE || "qyzCZ3tN9R";

// Permission bits used for the ticket channel.
const P_VIEW_CHANNEL = 1024;
const P_SEND_MESSAGES = 2048;
const P_READ_HISTORY = 65536;
const P_ATTACH_FILES = 32768;
const ALLOW_STAFF = P_VIEW_CHANNEL | P_SEND_MESSAGES | P_READ_HISTORY | P_ATTACH_FILES;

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

/** Discord API helper with the bot token. */
async function discord(path, opts = {}) {
  const r = await fetch(`${API}${path}`, {
    method: opts.method || "GET",
    headers: {
      Authorization: `Bot ${BOT_TOKEN}`,
      "Content-Type": "application/json",
      ...(opts.headers || {}),
    },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    signal: AbortSignal.timeout(10000),
  });
  let data = null;
  try {
    data = await r.json();
  } catch {
    data = null;
  }
  return { ok: r.ok, status: r.status, data };
}

/** Best-effort search of the guild member list for a Discord username. */
async function resolveUserByUsername(username) {
  if (!username || !GUILD_ID) return null;
  const want = String(username).toLowerCase().replace(/^@/, "").trim();
  let after = "";
  for (let page = 0; page < 5; page++) {
    const q = `?limit=1000${after ? `&after=${after}` : ""}`;
    const { ok, data } = await discord(`/guilds/${GUILD_ID}/members${q}`);
    if (!ok || !Array.isArray(data) || data.length === 0) break;
    const hit = data.find(
      (m) =>
        m.user &&
        (m.user.username || "").toLowerCase() === want ||
        (m.user.global_name || "").toLowerCase() === want
    );
    if (hit && hit.user) return hit.user.id;
    after = data[data.length - 1].user.id;
    if (data.length < 1000) break;
  }
  return null;
}

/** Format the order items into a readable Discord embed value (bot-compatible). */
function formatItems(items) {
  const lines = (Array.isArray(items) ? items : []).map((i) => {
    const qty = Number(i.qty) || 1;
    const price = Number(i.price) || 0;
    const name = String(i.name || "Item");
    const label = qty > 1 ? `${name} x${qty}` : name;
    return `✅ **${label}**: $${(price * qty).toFixed(2)}`;
  });
  const full = lines.join("\n");
  return full.length > 1000 ? full.slice(0, 997) + "..." : full || "No items";
}

/** Create the private ticket channel + post the order embed. */
async function createTicket({ orderId, name, email, items, total, discountPct, discordUsername, discordId }) {
  const memberId = discordId || (await resolveUserByUsername(discordUsername));

  const safeName = String(name || "customer")
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "")
    .slice(0, 20) || "customer";
  const shortId = String(orderId || Date.now()).replace(/[^a-z0-9-]/g, "").slice(-10);
  const channelName = `ticket-${safeName}-${shortId}`.slice(0, 100);

  const overwrites = [
    { id: GUILD_ID, type: 0, allow: "0", deny: String(P_VIEW_CHANNEL) },
    ...STAFF_ROLES.map((id) => ({ id, type: 0, allow: String(ALLOW_STAFF), deny: "0" })),
  ];
  if (memberId) {
    overwrites.push({ id: memberId, type: 1, allow: String(ALLOW_STAFF), deny: "0" });
  }

  const created = await discord(`/guilds/${GUILD_ID}/channels`, {
    method: "POST",
    body: {
      name: channelName,
      type: 0,
      parent_id: CATEGORY_ID,
      permission_overwrites: overwrites,
    },
  });
  if (!created.ok || !created.data || !created.data.id) {
    return { ok: false, status: created.status, error: created.data || "channel not created" };
  }
  const channelId = created.data.id;

  const fields = [
    { name: "Order ID", value: String(orderId || "—"), inline: true },
    { name: "Customer", value: String(name || "—"), inline: true },
    { name: "Grand Total", value: `$${(Number(total) || 0).toFixed(2)}`, inline: true },
  ];
  if (discountPct) {
    fields.push({ name: "Discount", value: `${Number(discountPct) || 0}%`, inline: true });
  }
  fields.push({ name: "Items", value: formatItems(items) });
  fields.push({
    name: "Discord",
    value: discordId
      ? `<@${discordId}>`
      : discordUsername
        ? `@${discordUsername}${memberId ? ` (<@${memberId}>)` : " (not in server yet)"}`
        : "No Discord username provided",
  });
  if (email) fields.push({ name: "Email", value: String(email).slice(0, 200), inline: true });

  const msg = await discord(`/channels/${channelId}/messages`, {
    method: "POST",
    body: {
      embeds: [
        {
          title: "New Order — PakSquad",
          color: 0xf5c518,
          description: `Order **${orderId || "—"}** has been placed. Handle the payment and delivery here.`,
          fields,
          footer: { text: memberId ? "Customer has access to this ticket" : "Customer is not in the server yet — grant access after they join" },
        },
      ],
      components: [
        {
          type: 1,
          components: [
            { type: 2, style: 1, label: "➕ Add Item", custom_id: "ws_add_item" },
            { type: 2, style: 1, label: "➖ Remove Item", custom_id: "ws_remove_item" },
            { type: 2, style: 4, label: "❌ Cancel Order", custom_id: "ws_cancel_order" },
          ],
        },
      ],
    },
  });

  return {
    ok: true,
    channelId,
    ticketUrl: `https://discord.com/channels/${GUILD_ID}/${channelId}`,
    invite: `https://discord.gg/${INVITE}`,
    customerGranted: Boolean(memberId),
    embedPosted: msg.ok,
  };
}

router.post("/discord/ticket", async (req, res) => {
  const me = authUser(req);
  const body = req.body || {};

  if (!BOT_TOKEN || !GUILD_ID) {
    return res.status(500).json({ error: "Discord ticket integration is not configured." });
  }

  const result = await createTicket({
    orderId: body.orderId,
    name: body.name,
    email: body.email,
    items: body.items,
    total: body.total,
    discountPct: body.discountPct,
    discordUsername: body.discordUsername,
    discordId: body.discordId || (me && me.discordId) || null,
  });

  if (!result.ok) {
    console.error("[tickets] failed to create channel:", result.status, result.error);
    return res.status(502).json({
      error: "Could not create the Discord ticket",
      invite: `https://discord.gg/${INVITE}`,
      detail: result.error,
    });
  }
  res.status(201).json(result);
});

export default router;
