/**
 * discord-members.ts — live RS Booster Discord member counts
 * --------------------------------------------------------------------
 * Fetches the real total member + online (presence) count from the
 * Discord Invite API so the "RS Booster • N Members" header badge shows
 * live numbers instead of a hardcoded value.
 *
 * Route:
 *   GET /api/discord/members -> { guild, total, online }
 *
 * Note: Discord's invite endpoint returns approximate counts. Results
 * are cached for 60s to stay within rate limits and keep the page fast.
 */

import express from "express";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

const INVITE_CODE = process.env.DISCORD_INVITE || "qyzCZ3tN9R";
const CACHE_TTL_MS = 60 * 1000;

let cache = { data: null as null | { guild: string; total: number; online: number }, at: 0 };

router.get("/discord/members", async (_req, res) => {
  if (cache.data && Date.now() - cache.at < CACHE_TTL_MS) {
    return res.json(cache.data);
  }
  try {
    const r = await fetch(
      `https://discord.com/api/v10/invites/${encodeURIComponent(INVITE_CODE)}?with_counts=true`,
      { signal: AbortSignal.timeout(8000) }
    );
    if (!r.ok) {
      return res.status(502).json({ error: `Discord returned ${r.status}` });
    }
    const j: any = await r.json();
    const data = {
      guild: (j.guild && j.guild.name) || "RS Booster",
      total: typeof j.approximate_member_count === "number" ? j.approximate_member_count : 0,
      online: typeof j.approximate_presence_count === "number" ? j.approximate_presence_count : 0,
    };
    cache = { data, at: Date.now() };
    return res.json(data);
  } catch (e: any) {
    return res.status(502).json({ error: "Could not reach Discord", detail: String(e && e.message) });
  }
});

export default router;
