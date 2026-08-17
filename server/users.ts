/**
 * users.ts — PakSquad user store (JSON file persistence)
 * --------------------------------------------
 * Since this app has no database, users are stored in a single JSON file.
 * To switch to MongoDB/PostgreSQL later, keep the same exported functions
 * and replace the internals with your DB queries.
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// data/users.json lives next to the server folder (project root/data).
const DATA_DIR = path.join(__dirname, "..", "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");

/** In-memory cache so we only read the file once per process. */
let usersCache = null;
let writeQueue = Promise.resolve();

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

/** Load all users from disk (lazy, cached). */
export function loadUsers() {
  if (usersCache) return usersCache;
  ensureDir();
  if (!fs.existsSync(USERS_FILE)) {
    usersCache = [];
    saveUsers(usersCache);
    return usersCache;
  }
  try {
    usersCache = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));
  } catch {
    usersCache = [];
  }
  return usersCache;
}

/** Persist the user array to disk (serialized to avoid race conditions). */
export function saveUsers(users) {
  ensureDir();
  writeQueue = writeQueue
    .then(() => fs.promises.writeFile(USERS_FILE, JSON.stringify(users, null, 2), "utf8"))
    .catch((err) => console.error("[users] failed to save:", err));
  return writeQueue;
}

/** Find a user by their Discord ID. */
export function findUserByDiscordId(discordId) {
  const users = loadUsers();
  return users.find((u) => u.discordId === discordId) || null;
}

/** Find a user by their email address. */
export function findUserByEmail(email) {
  if (!email) return null;
  const users = loadUsers();
  return users.find((u) => u.email && u.email.toLowerCase() === email.toLowerCase()) || null;
}

/** Find a user by a plain id. */
export function findUserById(id) {
  const users = loadUsers();
  return users.find((u) => u.id === id) || null;
}

/** Find a user by their Discord username, display name or email (case-insensitive). */
export function findUserByUsername(username) {
  if (!username) return null;
  const want = String(username).toLowerCase().trim().replace(/^@/, "");
  if (!want) return null;
  const users = loadUsers();
  return (
    users.find((u) => u.discordUsername && u.discordUsername.toLowerCase() === want) ||
    users.find((u) => u.name && u.name.toLowerCase() === want) ||
    users.find((u) => u.email && u.email.toLowerCase() === want) ||
    users.find((u) => u.id && u.id.toLowerCase() === want) ||
    null
  );
}

/** Set a user's role ("user" | "staff"). Returns the updated user or null. */
export function setUserRole(userId, role) {
  const users = loadUsers();
  const user = users.find((u) => u.id === userId);
  if (!user) return null;
  user.role = role === "staff" ? "staff" : "user";
  user.updatedAt = new Date().toISOString();
  saveUsers(users);
  return user;
}

/**
 * Create a brand new user from Discord profile data.
 * Returns the created user object.
 */
export function createUser(discordProfile) {
  const users = loadUsers();
  const now = new Date().toISOString();
  const user = {
    id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    discordId: discordProfile.id,
    discordUsername: discordProfile.username,
    discordAvatar: discordProfile.avatar, // raw Discord avatar hash
    name: discordProfile.username || "PakMember",
    email: discordProfile.email || null,
    avatarUrl: buildAvatarUrl(discordProfile),
    role: "user",
    createdAt: now,
    updatedAt: now,
  };
  users.push(user);
  saveUsers(users);
  return user;
}

/**
 * Link an existing user (matched by email) to a Discord account.
 * Returns the updated user.
 */
export function linkDiscordToUser(user, discordProfile) {
  const users = loadUsers();
  user.discordId = discordProfile.id;
  user.discordUsername = discordProfile.username;
  user.discordAvatar = discordProfile.avatar;
  user.avatarUrl = buildAvatarUrl(discordProfile);
  if (discordProfile.email && !user.email) user.email = discordProfile.email;
  user.updatedAt = new Date().toISOString();

  const idx = users.findIndex((u) => u.id === user.id);
  if (idx !== -1) users[idx] = user;
  saveUsers(users);
  return user;
}

/** Build a full Discord CDN avatar URL (falls back to default avatar). */
export function buildAvatarUrl(profile) {
  if (!profile.avatar) {
    const defaultIndex = Number(profile.discriminator % 5) || 0;
    return `https://cdn.discordapp.com/embed/avatars/${defaultIndex}.png`;
  }
  const ext = profile.avatar.startsWith("a_") ? "gif" : "png";
  return `https://cdn.discordapp.com/avatars/${profile.id}/${profile.avatar}.${ext}?size=256`;
}
