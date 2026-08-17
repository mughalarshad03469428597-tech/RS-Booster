import express from "express";
import path from "path";
import dotenv from "dotenv";
import discordAuth from "./server/discord-auth.js";
import hiscoreRouter from "./server/hiscore.js";
import listingsRouter from "./server/listings.js";
import ownerSettingsRouter from "./server/owner-settings.js";
import ownerMembersRouter from "./server/owner-members.js";
import discordMembersRouter from "./server/discord-members.js";
import discordTicketsRouter from "./server/discord-tickets.js";
import walletRouter from "./server/wallet.js";
import chatRouter from "./server/chat.js";
import reviewsRouter from "./server/reviews.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Parse JSON bodies for API endpoints (25mb so base64 images fit)
app.use(express.json({ limit: "25mb" }));

// Discord OAuth2 authentication routes
app.use("/api/auth", discordAuth);

// OSRS Hiscore lookup proxy
app.use("/api", hiscoreRouter);

// Account marketplace (server-side listings)
app.use("/api", listingsRouter);

// Owner control settings (server-side persistence for all visitors)
app.use("/api", ownerSettingsRouter);

// Orders + member activity tracking (owner dashboard)
app.use("/api", ownerMembersRouter);

// Live Discord member counts (server invite stats)
app.use("/api", discordMembersRouter);

// Auto-created Discord tickets after checkout
app.use("/api", discordTicketsRouter);

// Member wallet (balance, total spent, transactions)
app.use("/api", walletRouter);

// Customer ↔ staff chat
app.use("/api", chatRouter);

// Customer reviews (public read, Discord-logged-in write)
app.use("/api", reviewsRouter);

// Serve all static files from root
app.use(express.static(process.cwd()));

// Serve index.html for any unhandled request
app.use((req, res) => {
  const pagePath = path.join(process.cwd(), req.path);
  res.sendFile(pagePath, (err) => {
    if (err) {
      res.sendFile(path.join(process.cwd(), "index.html"));
    }
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
