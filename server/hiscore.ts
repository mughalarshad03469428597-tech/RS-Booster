/**
 * hiscore.ts — OSRS Hiscore lookup proxy
 * --------------------------------------
 * Proxies the official OSRS hiscores (lite) API so the browser can look up
 * an account like RuneLite does. Returns combat level, total level and the
 * full skill table.
 */

import express from "express";

const hiscoreRouter = express.Router();

const SKILLS = [
  "Overall",
  "Attack",
  "Defence",
  "Strength",
  "Hitpoints",
  "Ranged",
  "Prayer",
  "Magic",
  "Cooking",
  "Woodcutting",
  "Fletching",
  "Fishing",
  "Firemaking",
  "Crafting",
  "Smithing",
  "Mining",
  "Herblore",
  "Agility",
  "Thieving",
  "Slayer",
  "Farming",
  "Runecrafting",
  "Hunter",
  "Construction",
];

function parseLevels(text) {
  const lines = text.split("\n").filter((l) => l.trim());
  const result = [];
  for (let i = 0; i < Math.min(lines.length, SKILLS.length); i++) {
    const [rank, level, xp] = lines[i].split(",").map((n) => parseInt(n, 10) || 0);
    result.push({ skill: SKILLS[i], rank, level, xp });
  }
  return result;
}

/** Standard OSRS combat level formula. */
function combatLevel(levels) {
  const get = (i) => (levels[i] ? levels[i].level : 1);
  const base = 0.25 * (get(2) + get(4) + Math.floor(get(6) / 2));
  const melee = 0.325 * (get(1) + get(3));
  const range = 0.325 * (Math.floor(get(5) / 2) + get(5));
  const mage = 0.325 * (Math.floor(get(7) / 2) + get(7));
  return Math.floor(base + Math.max(melee, range, mage));
}

hiscoreRouter.get("/hiscore", async (req, res) => {
  const name = String(req.query.name || "").trim();
  if (!name) return res.status(400).json({ error: "Account name is required" });
  try {
    const url =
      "https://secure.runescape.com/m=hiscore_oldschool/index_lite.ws?player=" +
      encodeURIComponent(name);
    const r = await fetch(url, { headers: { "User-Agent": "RS Booster/1.0" } });
    if (r.status === 404) return res.json({ found: false, name });
    if (!r.ok) return res.status(502).json({ error: "Hiscore service unavailable" });
    const text = await r.text();
    const levels = parseLevels(text);
    const overall = levels[0] || { level: 0, rank: 0 };
    res.json({
      found: true,
      name,
      combat: combatLevel(levels),
      total: overall.level,
      totalRank: overall.rank,
      levels,
    });
  } catch {
    res.status(502).json({ error: "Lookup failed" });
  }
});

export default hiscoreRouter;
