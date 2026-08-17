(function () {
  "use strict";

  var CART_KEY = "paksquad_cart";
  var USER_KEY = "paksquad_user";
  var OWNER = (window.PakOwner && window.PakOwner.getSettings()) || null;
  var OWNER_SITE = (OWNER && OWNER.site) || null;
  var PROMO_CODE = (OWNER_SITE && OWNER_SITE.promoCode) ? OWNER_SITE.promoCode : "SQUAD35";
  var PROMO_PCT = (OWNER_SITE && OWNER_SITE.promoPct) ? parseInt(OWNER_SITE.promoPct, 10) : 35;
  var DISCORD_LINK = (OWNER_SITE && OWNER_SITE.discord) ? OWNER_SITE.discord : "https://discord.gg/qyzCZ3tN9R";

  /* ---------------- Product data ---------------- */
  var PRODUCTS = {
    accounts: [],
    gold: [
      { id: "gold-1", cat: "gold", img: "/assets/icon/osrs-coins.png", tag: "OSRS Gold", name: "1M Gold", desc: "Safe in-game delivery, no need to share your password.", price: 0.25, hot: false },
      { id: "gold-2", cat: "gold", img: "/assets/icon/osrs-coins.png", tag: "OSRS Gold", name: "10M Gold", desc: "Trade-in-game delivery with a verified middleman if you prefer.", price: 2.50, hot: false },
      { id: "gold-3", cat: "gold", img: "/assets/icon/osrs-coins.png", tag: "OSRS Gold", name: "50M Gold", desc: "Bulk gold orders at the best rate. Fast drop-trade or trade.", price: 12.50, hot: true },
      { id: "gold-4", cat: "gold", img: "/assets/icon/osrs-coins.png", tag: "OSRS Gold", name: "100M Gold", desc: "The PakSquad bulk special. Best price per mil, delivered fast.", price: 25.00, hot: true },
      { id: "gold-5", cat: "gold", img: "/assets/icon/osrs-coins.png", tag: "OSRS Gold", name: "500M Gold", desc: "Big order? We've got your back with VIP priority delivery.", price: 125.00, hot: false },
      { id: "gold-6", cat: "gold", emoji: "🪙", tag: "Sell Gold", name: "Sell Your Gold", desc: "We buy gold at $0.19/M. Get a quote in our Discord and get paid fast.", price: 0, hot: false, soldOut: true }
    ],
    services: [
      // Minigames (29)
      { id: "svc-ba", cat: "services", img: "/assets/services_icon/minigames_icon/barbarian_assault.png", tag: "Minigames", name: "Barbarian Assault", desc: "Click to view pricing", price: 10.00, hot: true },
      { id: "svc-wt", cat: "services", img: "/assets/services_icon/minigames_icon/wintertodt.png", tag: "Minigames", name: "Wintertodt", desc: "Professional OSRS service by verified experts", price: 14.00, hot: false },
      { id: "svc-wg", cat: "services", img: "/assets/services_icon/minigames_icon/warrior_guild.png", tag: "Minigames", name: "Warrior Guild", desc: "Professional OSRS service by verified experts", price: 6.00, hot: false },
      { id: "svc-tf", cat: "services", img: "/assets/services_icon/minigames_icon/tithe_farm.png", tag: "Minigames", name: "Tithe Farm Items", desc: "Click to view pricing", price: 8.00, hot: false },
      { id: "svc-tp", cat: "services", img: "/assets/services_icon/minigames_icon/tempoross.png", tag: "Minigames", name: "Tempoross", desc: "Click to view pricing", price: 11.00, hot: false },
      { id: "svc-tt", cat: "services", img: "/assets/services_icon/cat_icon/forestry.png", tag: "Minigames", name: "Forestry", desc: "Woodcutting events, Forestry kits & rewards", price: 7.00, hot: false },
      { id: "svc-gotr", cat: "services", img: "/assets/services_icon/minigames_icon/guardians_of_the_rift.png", tag: "Minigames", name: "Guardians of the Rift", desc: "Abyssal outfit, needle, lantern & points", price: 15.00, hot: true },
      { id: "svc-pc", cat: "services", img: "/assets/services_icon/minigames_icon/pest_control.png", tag: "Minigames", name: "Pest Control", desc: "Full Void Knight outfit & Elite upgrade", price: 12.00, hot: false },
      { id: "svc-ma", cat: "services", img: "/assets/services_icon/minigames_icon/mage_arena.png", tag: "Minigames", name: "Mage Arena I & II", desc: "God capes and Imbued God Capes unlocked", price: 5.00, hot: false },
      { id: "svc-chompy", cat: "services", img: "/assets/services_icon/minigames_icon/chompy_bird.png", tag: "Minigames", name: "Chompy Bird Hunting", desc: "Chompy kills for diaries and hat ranks", price: 9.00, hot: false },
      { id: "svc-tb", cat: "services", img: "/assets/services_icon/minigames_icon/trouble_brewing.png", tag: "Minigames", name: "Trouble Brewing", desc: "Stuff and naval outfit pieces", price: 8.00, hot: false },
      { id: "svc-cw", cat: "services", img: "/assets/services_icon/minigames_icon/castle_wars.png", tag: "Minigames", name: "Castle Wars", desc: "Gold ticket farming & decorative armor", price: 15.00, hot: false },
      { id: "svc-sw", cat: "services", img: "/assets/services_icon/minigames_icon/soul_wars.png", tag: "Minigames", name: "Soul Wars", desc: "Zeal tokens, spoil crates & pet farming", price: 10.00, hot: false },
      { id: "svc-barrows", cat: "services", img: "/assets/services_icon/minigames_icon/barrows.png", tag: "Minigames", name: "Barrows Minigame", desc: "Barrows chest runs & armor sets", price: 0.30, hot: false },
      { id: "svc-vm", cat: "services", img: "/assets/services_icon/cat_icon/volcanic_mine.png", tag: "Minigames", name: "Volcanic Mine", desc: "Teleport tablets, ore rewards & Mining XP boosts", price: 18.00, hot: false },
      { id: "svc-bf", cat: "services", img: "/assets/services_icon/minigames_icon/blast_furnace.png", tag: "Minigames", name: "Blast Furnace", desc: "Coal bag, ice gloves & bar smithing", price: 7.00, hot: false },
      { id: "svc-mh", cat: "services", img: "/assets/services_icon/minigames_icon/mahogany_homes.png", tag: "Minigames", name: "Mahogany Homes", desc: "Plank sack, Carpenter outfit & points", price: 12.00, hot: false },
      { id: "svc-rd", cat: "services", img: "/assets/services_icon/minigames_icon/rogues_den.png", tag: "Minigames", name: "Rogues' Den", desc: "Full Rogue outfit for 2x thieving loot", price: 6.00, hot: false },
      { id: "svc-gr", cat: "services", img: "/assets/services_icon/minigames_icon/gnome_restaurant.png", tag: "Minigames", name: "Gnome Restaurant", desc: "Gnome scarf & mint cake farming", price: 8.00, hot: false },
      { id: "svc-lms", cat: "services", img: "/assets/services_icon/minigames_icon/last_man_standing.png", tag: "Minigames", name: "LMS (Last Man Standing)", desc: "LMS points, halo & imbue scrolls", price: 10.00, hot: false },
      { id: "svc-sm", cat: "services", img: "/assets/services_icon/minigames_icon/shades_of_mortton.png", tag: "Minigames", name: "Shades of Mort'ton", desc: "Zealot robes & Pyre log burning", price: 11.00, hot: false },
      { id: "svc-pp", cat: "services", img: "/assets/services_icon/minigames_icon/pyramid_plunder.png", tag: "Minigames", name: "Pyramid Plunder", desc: "Pharaoh's sceptre farming & Thieving XP", price: 14.00, hot: true },
      { id: "svc-nmz", cat: "services", img: "/assets/services_icon/minigames_icon/nightmare_zone.png", tag: "Minigames", name: "Nightmare Zone (NMZ)", desc: "NMZ points boost & item imbues", price: 9.00, hot: true },
      { id: "svc-mlm", cat: "services", img: "/assets/services_icon/minigames_icon/motherlode_mine.png", tag: "Minigames", name: "Motherlode Mine", desc: "Prospector outfit, Coal bag & Gem bag", price: 12.00, hot: false },
      { id: "svc-mm", cat: "services", img: "/assets/services_icon/minigames_icon/mastering_mixology.png", tag: "Minigames", name: "Mastering Mixology", desc: "Potion storage, reagent pouches & Herblore rewards", price: 16.00, hot: true },
      { id: "svc-mta", cat: "services", img: "/assets/services_icon/minigames_icon/mage_training_arena.png", tag: "Minigames", name: "Mage Training Arena", desc: "Infinity robes, Infinity hat & Master wand", price: 13.00, hot: false },
      { id: "svc-gf", cat: "services", img: "/assets/services_icon/minigames_icon/giants_foundry.png", tag: "Minigames", name: "Giants' Foundry", desc: "Double cannonball mould, Colossus blade & Smithing", price: 11.00, hot: false },
      { id: "svc-graceful", cat: "services", img: "/assets/services_icon/minigames_icon/graceful_outfit.png", tag: "Minigames", name: "Full Graceful Outfit", desc: "Full Graceful set from rooftop agility courses", price: 20.00, hot: true },
      { id: "svc-bh", cat: "services", img: "/assets/services_icon/minigames_icon/bounty_hunter.png", tag: "Minigames", name: "Bounty Hunter", desc: "Bounty crates, emblem upgrades & PvP points", price: 15.00, hot: true },

      // Bundles (7)
      { id: "svc-bnd-bg", cat: "services", img: "/assets/services_icon/bundles_icon/barrows_gloves.png", tag: "Bundles", name: "Barrows Gloves", desc: "Professional OSRS service by verified experts", price: 45.00, hot: true },
      { id: "svc-bnd-max", cat: "services", img: "/assets/services_icon/bundles_icon/max_melee.png", tag: "Bundles", name: "Max Melee From Scratch", desc: "You will provide all membership and supplies for the service", price: 99.00, hot: true },
      { id: "svc-bnd-mg", cat: "services", img: "/assets/services_icon/bundles_icon/mithril_gloves.png", tag: "Bundles", name: "Mithril Gloves", desc: "You will provide all membership and supplies for the service", price: 22.50, hot: false },
      { id: "svc-bnd-qc", cat: "services", img: "/assets/services_icon/bundles_icon/quest_cape.png", tag: "Bundles", name: "Quest Cape", desc: "You will provide all membership and supplies for the service", price: 252.00, hot: true },
      { id: "svc-bnd-sote", cat: "services", img: "/assets/services_icon/bundles_icon/song_of_the_elves.png", tag: "Bundles", name: "Song of The Elves", desc: "You will provide all membership and supplies for the service", price: 40.00, hot: true },
      { id: "svc-bnd-1", cat: "services", img: "/assets/services_icon/bundles_icon/ironman_starter.png", tag: "Bundles", name: "Ironman Starter Bundle", desc: "Graceful, Barrows Gloves & Fire Cape pack", price: 40.00, hot: false },
      { id: "svc-bnd-4", cat: "services", img: "/assets/services_icon/bundles_icon/mid_game_bossing.png", tag: "Bundles", name: "Mid-Game Bossing Pack", desc: "Fire Cape, Fighter Torso, Defender & RFD Gloves", price: 31.00, hot: false },
      { id: "svc-bnd-qb", cat: "services", img: "/assets/services_icon/bundles_icon/quest_skill_combo.png", tag: "Bundles", name: "Quest Bundle (Any 5)", desc: "Pick any five quests and save. Mix and match freely.", price: 24.99, hot: false },

      // Bossing / PvM (11)
      { id: "svc-slayer-bosses", cat: "services", img: "/assets/services_icon/bossing_icon/slayer_bosses.png", tag: "Bossing / PvM", name: "Slayer Bosses", desc: "Prices below are per kill. Upcharges may apply based on supplies. You keep all loot.", price: 0.14, hot: true },
      { id: "svc-pvm-bosses", cat: "services", img: "https://oldschool.runescape.wiki/images/Vorkath.png", tag: "Bossing / PvM", name: "PvM Bosses", desc: "Prices below are per kill. Upcharges may apply based on supplies. You keep all loot.", price: 0.11, hot: false },
      { id: "svc-wildy-bosses", cat: "services", img: "https://oldschool.runescape.wiki/images/Voidwaker_detail.png", tag: "Bossing / PvM", name: "Wilderness Bosses", desc: "Prices below are per kill. Upcharges may apply based on supplies. You keep all loot.", price: 0.12, hot: true },
      { id: "svc-gwd-bosses", cat: "services", img: "/assets/services_icon/bossing_icon/god_war_bosses.png", tag: "Bossing / PvM", name: "God War Bosses", desc: "Professional OSRS service by verified experts", price: 0.50, hot: false },
      { id: "svc-dt2-bosses", cat: "services", img: "/assets/services_icon/bossing_icon/dt2_bosses.png", tag: "Bossing / PvM", name: "Desert Treasure 2 bosses", desc: "Professional OSRS service by verified experts", price: 0.29, hot: false },
      { id: "svc-doom-mokhaiotl", cat: "services", img: "/assets/services_icon/bossing_icon/doom_of_mokhaiotl.png", tag: "Bossing / PvM", name: "Doom of Mokhaiotl", desc: "Professional OSRS service by verified experts", price: 1.40, hot: true },
      { id: "svc-yama", cat: "services", img: "https://oldschool.runescape.wiki/images/Yama.png", tag: "Bossing / PvM", name: "Yama", desc: "Professional OSRS service by verified experts", price: 1.65, hot: false },
      { id: "svc-royal-titans", cat: "services", img: "/assets/services_icon/bossing_icon/royal_titans.png", tag: "Bossing / PvM", name: "Royal Titans", desc: "Prices below are per kill. Upcharges may apply based on supplies. You keep all loot.", price: 0.10, hot: true },
      { id: "svc-cox", cat: "services", img: "https://oldschool.runescape.wiki/images/Chambers_of_Xeric_logo.png", tag: "Raids", name: "Chambers of Xeric (CoX)", desc: "Normal & Challenge Mode KC & scroll runs", price: 1.50, hot: true },
      { id: "svc-tob", cat: "services", img: "https://oldschool.runescape.wiki/images/Theatre_of_Blood_logo.png", tag: "Raids", name: "Theatre of Blood (ToB)", desc: "ToB regular & hard mode KC & drop boost", price: 1.50, hot: false },
      { id: "svc-toa", cat: "services", img: "https://oldschool.runescape.wiki/images/Tombs_of_Amascut.png", tag: "Raids", name: "Tombs of Amascut (ToA)", desc: "High invocation runs (up to 500+ inv)", price: 1.50, hot: true },

      // Corrupted Gauntlet (3)
      { id: "svc-cg-n", cat: "services", img: "/assets/services_icon/corrupted_gauntlet_icon/gauntlet_normal.png", tag: "Corrupted Gauntlet", name: "Gauntlet Normal KC", desc: "Fast prep & manual normal Gauntlet KC", price: 0.25, hot: false },
      { id: "svc-cg-c", cat: "services", img: "/assets/services_icon/corrupted_gauntlet_icon/corrupted_gauntlet.png", tag: "Corrupted Gauntlet", name: "Corrupted Gauntlet KC", desc: "CG kills with pet & enhanced seed farming", price: 0.45, hot: true },
      { id: "svc-cg-pkg", cat: "services", img: "/assets/services_icon/corrupted_gauntlet_icon/cg_enhanced_seed.png", tag: "Corrupted Gauntlet", name: "CG Enhanced Seed Package", desc: "Full CG grind until Bowfa / Enhanced seed drop", price: 180.00, hot: false },

      // Firecapes / Infernal (3)
      { id: "svc-inf", cat: "services", img: "/assets/services_icon/firecapes_icon/infernal_cape.png", tag: "Firecapes / Infernal", name: "Infernal Cape", desc: "100% hand done by top manual boosters", price: 42.00, hot: true },
      { id: "svc-fc", cat: "services", img: "/assets/services_icon/firecapes_icon/fire_cape.png", tag: "Firecapes / Infernal", name: "Fire Cape", desc: "Fast & safe Fire Cape run for any combat build", price: 2.40, hot: false },
      { id: "svc-quiv", cat: "services", img: "/assets/services_icon/firecapes_icon/dizanas_quiver.png", tag: "Firecapes / Infernal", name: "Dizana's Quiver", desc: "Fortis Colosseum full completion for Dizana's Quiver", price: 28.00, hot: true },

      // Achievement Diaries (12)
      { id: "svc-dia-ard", cat: "services", img: "/assets/services_icon/diaries_icon/ardougne_diary.png", tag: "Achievement Diaries", name: "Ardougne Diary", desc: "Ardougne Cloak 1-4 easy to elite completion", price: 1.30, hot: false },
      { id: "svc-dia-lum", cat: "services", img: "/assets/services_icon/diaries_icon/lumbridge_diary.png", tag: "Achievement Diaries", name: "Lumbridge & Draynor Diary", desc: "Explorer's ring 1-4 & alchemy perks", price: 1.30, hot: false },
      { id: "svc-dia-var", cat: "services", img: "/assets/services_icon/diaries_icon/varrock_diary.png", tag: "Achievement Diaries", name: "Varrock Diary", desc: "Varrock Armour 1-4 & battlestaff perks", price: 1.40, hot: false },
      { id: "svc-dia-mor", cat: "services", img: "/assets/services_icon/diaries_icon/morytania_diary.png", tag: "Achievement Diaries", name: "Morytania Diary", desc: "Morytania Legs 1-4 & Barrows rune boost", price: 1.40, hot: false },
      { id: "svc-dia-west", cat: "services", img: "/assets/services_icon/diaries_icon/western_diary.png", tag: "Achievement Diaries", name: "Western Provinces Diary", desc: "Western Banner 1-4 & Elite Void unlock", price: 1.50, hot: false },
      { id: "svc-dia-kan", cat: "services", img: "/assets/services_icon/diaries_icon/kandarin_diary.png", tag: "Achievement Diaries", name: "Kandarin Diary", desc: "Kandarin Headgear 1-4 & bolt proc boost", price: 1.40, hot: false },
      { id: "svc-dia-des", cat: "services", img: "/assets/services_icon/diaries_icon/desert_diary.png", tag: "Achievement Diaries", name: "Desert Diary", desc: "Desert Amulet 1-4 & Nardah statue teleport", price: 1.50, hot: false },
      { id: "svc-dia-fal", cat: "services", img: "/assets/services_icon/diaries_icon/falador_diary.png", tag: "Achievement Diaries", name: "Falador Diary", desc: "Falador Shield 1-4 & prayer restore perk", price: 1.30, hot: false },
      { id: "svc-dia-frem", cat: "services", img: "/assets/services_icon/diaries_icon/fremennik_diary.png", tag: "Achievement Diaries", name: "Fremennik Diary", desc: "Fremennik Sea Boots 1-4 & DKs note drops", price: 1.40, hot: false },
      { id: "svc-dia-kou", cat: "services", img: "/assets/services_icon/diaries_icon/kourend_diary.png", tag: "Achievement Diaries", name: "Kourend & Kebos Diary", desc: "Rada's Blessing 1-4 & Ash sanctifier perk", price: 1.50, hot: false },
      { id: "svc-dia-wild", cat: "services", img: "/assets/services_icon/diaries_icon/wilderness_diary.png", tag: "Achievement Diaries", name: "Wilderness Diary", desc: "Wilderness Sword 1-4 & instant teleports", price: 1.60, hot: false },
      { id: "svc-dia-kar", cat: "services", img: "/assets/services_icon/diaries_icon/karamja_diary.png", tag: "Achievement Diaries", name: "Karamja Diary", desc: "Karamja Gloves 1-4 & Duradel teleports", price: 1.30, hot: false },

      // Ironman & Gathering (7)
      { id: "svc-iron-agil-pyr", cat: "services", img: "/assets/services_icon/cat_icon/pyramid_top_detail.png", tag: "Ironman & Gathering", name: "Agility Pyramid", desc: "Professional OSRS service by verified experts", price: 0.11, hot: false },
      { id: "svc-iron-ores-bars", cat: "services", img: "/assets/services_icon/ironman_icon/buying_ores_bars.png", tag: "Ironman & Gathering", name: "Buying Ores & Making Bars", desc: "Professional OSRS service by verified experts", price: 0.001, hot: false },
      { id: "svc-iron-air-orb", cat: "services", img: "/assets/services_icon/ironman_icon/air_orb.png", tag: "Ironman & Gathering", name: "Air Orb", desc: "Professional OSRS service by verified experts", price: 0.0019, hot: false },
      { id: "svc-iron-1", cat: "services", img: "/assets/services_icon/ironman_icon/ironman_supply.png", tag: "Ironman & Gathering", name: "Ironman Supply Farming", desc: "Herblore, Crafting & Construction materials", price: 15.00, hot: false },
      { id: "svc-iron-2", cat: "services", img: "/assets/services_icon/ironman_icon/birdhouse_farm.png", tag: "Ironman & Gathering", name: "Birdhouse & Farm Runs", desc: "Bird nest farming, tree runs & seed collecting ($0.50 per run)", price: 0.50, hot: false },
      { id: "svc-iron-3", cat: "services", img: "/assets/services_icon/ironman_icon/giant_mole.png", tag: "Ironman & Gathering", name: "Giant Mole & Nest Farm", desc: "Mole skin & claw farming for brew nests ($0.01 per nest)", price: 0.01, hot: false },
      { id: "svc-iron-4", cat: "services", img: "/assets/services_icon/ironman_icon/sand_seaweed.png", tag: "Ironman & Gathering", name: "Sand & Seaweed Mining", desc: "Bucket of sand & giant seaweed stock farming ($1 per 1k)", price: 1.00, hot: false },

      // Sailing Offers (1)
      { id: "svc-sail", cat: "services", img: "/assets/services_icon/sailing_icon/sailing.png", tag: "Sailing Offers", name: "Sailing Powerleveling", desc: "Island exploration, boat upgrades & sailing exp", price: 25.00, hot: true }
    ],
    quests: [
      { id: "q-1", cat: "quests", emoji: "🗺️", tag: "Master", name: "Dragon Slayer II", desc: "The big one. Fully quested with all rewards claimed.", price: 8.50, hot: false },
      { id: "q-2", cat: "quests", emoji: "🕷️", tag: "Master", name: "Song of the Elves", desc: "Prifddinas unlocked. Includes all prerequisite quests.", price: 8.84, hot: true },
      { id: "q-3", cat: "quests", emoji: "🏆", tag: "Grandmaster", name: "Quest Cape", desc: "Every quest completed from scratch (196 quests). Cape + skillcape slot.", price: 130.00, hot: true, per: "from" },
      { id: "q-4", cat: "quests", emoji: "📜", tag: "Starter", name: "Recipe for Disaster", desc: "Full RFD chain — barrows gloves unlocked with every subquest.", price: 14.41, hot: false },
      { id: "q-5", cat: "quests", emoji: "⚓", tag: "Novice", name: "Beneath Cursed Sands", desc: "Quick and reliable quest completion service.", price: 8.00, hot: false },
      { id: "q-7", cat: "quests", emoji: "💀", tag: "Grandmaster", name: "Desert Treasure II", desc: "The awakened heights. Full quest with the blue/green/red/white rewards.", price: 12.58, hot: true },
      { id: "q-8", cat: "quests", emoji: "🐒", tag: "Grandmaster", name: "Monkey Madness II", desc: "MM2 fully completed, demonic gorillas unlocked.", price: 9.52, hot: false }
    ],
    skills: [
      { id: "sk-wc", cat: "skills", img: "../assets/skills/woodcutting.png", tag: "99 Service", name: "99 Woodcutting", desc: "Teak, redwoods or Forestry — your call. Level 1 to 99, hand done.", price: 112.99, hot: false },
      { id: "sk-mine", cat: "skills", img: "../assets/skills/mining.png", tag: "99 Service", name: "99 Mining", desc: "Motherlode, powermining or volcanic mine, your preference.", price: 184.99, hot: false },
      { id: "sk-fish", cat: "skills", img: "../assets/skills/fishing.png", tag: "99 Service", name: "99 Fishing", desc: "Barbarian fishing to 99 — AFK friendly, done while you sleep.", price: 137.99, hot: false },
      { id: "sk-cook", cat: "skills", img: "../assets/skills/cooking.png", tag: "99 Service", name: "99 Cooking", desc: "One of the fastest 99s in the game, done in a single session.", price: 54.99, hot: true },
      { id: "sk-agil", cat: "skills", img: "../assets/skills/agility.png", tag: "99 Service", name: "99 Agility", desc: "Rooftops to Sepulchre. The grind everyone hates — we love it.", price: 199.99, hot: true },
      { id: "sk-rc", cat: "skills", img: "../assets/skills/runecraft.png", tag: "99 Service", name: "99 Runecraft", desc: "GOTR, lavas or Zeah bloods. The true max cape blocker, sorted.", price: 159.99, hot: false },
      { id: "sk-hunt", cat: "skills", img: "../assets/skills/hunter.png", tag: "99 Service", name: "99 Hunter", desc: "Black chins, salamanders or herbiboar — quickest path to 99.", price: 274.99, hot: false },
      { id: "sk-slay", cat: "skills", img: "../assets/skills/slayer.png", tag: "99 Service", name: "99 Slayer", desc: "Best slayer master, efficient tasks, zero wasted time.", price: 224.99, hot: false },
      { id: "sk-cons", cat: "skills", img: "../assets/skills/construction.png", tag: "99 Service", name: "99 Construction", desc: "Mahogany homes or furniture — fast, tidy and max cape ready.", price: 34.99, hot: false },
      { id: "sk-fletch", cat: "skills", img: "../assets/skills/fletching.png", tag: "99 Service", name: "99 Fletching", desc: "The cheapest 99 in OSRS. Darts and bows to 99, delivered quick.", price: 18.99, hot: true },
      { id: "sk-combo", cat: "skills", img: "../assets/skills/combat.png", tag: "Combo", name: "Maxed Combat (99 all)", desc: "All combat skills to 99 with a gear progression plan. Full melee, ranged, magic and HP.", price: 399.99, hot: false },
      { id: "sk-max", cat: "skills", img: "../assets/skills/combat.png", tag: "Combo", name: "Max Cape Package", desc: "All 23 skills to 99 including Sailing. The complete PakSquad max grind, quoted in Discord.", price: 0, hot: false }
    ]
  };

  var CATEGORY_META = {
    accounts: { title: "Premium Accounts", desc: "Hand-leveled, secure accounts ready for instant delivery." },
    gold: { title: "OSRS Gold", desc: "Fast, safe gold delivery — no password ever needed." },
    services: { title: "Boosting Services", desc: "Inferno, raids and PvM handled by verified experts." },
    quests: { title: "Questing Services", desc: "From quest cape to quest bundles, done by hand." },
    skills: { title: "Powerleveling", desc: "99s and maxed stats, done properly by real players." }
  };

  /* ---------------- Helpers ---------------- */
  function money(n) {
    if (n <= 0) return "Quote only";
    return "$" + n.toFixed(2);
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function getCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
    catch (e) { return []; }
  }
  function setCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCart();
  }
  function cartTotal() {
    return getCart().reduce(function (s, i) { return s + i.price * i.qty; }, 0);
  }

  function findProduct(id) {
    var sl = getSellerListings();
    for (var j = 0; j < sl.length; j++) {
      if (sl[j].id === id) return sl[j];
    }
    for (var k in PRODUCTS) {
      for (var i = 0; i < PRODUCTS[k].length; i++) {
        if (PRODUCTS[k][i].id === id) return PRODUCTS[k][i];
      }
    }
    return null;
  }

  /* ---------------- Toasts ---------------- */
  function toast(msg, ok) {
    var wrap = document.querySelector(".toast-wrap");
    if (!wrap) { wrap = document.createElement("div"); wrap.className = "toast-wrap"; document.body.appendChild(wrap); }
    var t = document.createElement("div");
    t.className = "toast";
    t.style.borderLeftColor = ok === false ? "var(--danger)" : "var(--accent)";
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(function () { t.classList.add("out"); }, 2600);
    setTimeout(function () { t.remove(); }, 2900);
  }

  /* ---------------- Cart UI ---------------- */
  function renderCart() {
    var cart = getCart();
    var drawer = document.getElementById("cart-drawer");
    var itemsEl = document.getElementById("cart-items");
    var totalEl = document.getElementById("cart-total");
    var badge = document.getElementById("cart-count");
    if (!drawer) return;

    var count = cart.reduce(function (s, i) { return s + i.qty; }, 0);
    if (badge) { badge.textContent = count; badge.style.display = count ? "grid" : "none"; }

    if (!cart.length) {
      itemsEl.innerHTML = '<div class="empty-cart"><div class="big">🛒</div>Your cart is empty.<br>Browse the shop and add something.</div>';
    } else {
      itemsEl.innerHTML = cart.map(function (i) {
        var thumb = i.img ? '<img src="' + i.img + '" alt="" class="cart-thumb">' : '<span class="emoji">' + (i.emoji || "📦") + '</span>';
        return '<div class="cart-line" data-id="' + i.id + '">' +
          thumb +
          '<div class="info"><b>' + i.name + '</b><span>Qty: ' + i.qty + '</span></div>' +
          '<span class="price">' + money(i.price * i.qty) + '</span>' +
          '<button class="rm" data-rm="' + i.id + '" aria-label="Remove">&times;</button>' +
          '</div>';
      }).join("");
    }
    totalEl.textContent = money(cartTotal());
  }

  function addToCart(id) {
    var p = findProduct(id);
    if (!p) return;
    if (p.soldOut) { toast("That item is currently sold out.", false); return; }
    var cart = getCart();
    var found = null;
    for (var i = 0; i < cart.length; i++) if (cart[i].id === id) found = cart[i];
    if (found) found.qty += 1; else cart.push({ id: p.id, img: p.img || (p.images && p.images[0]) || null, emoji: p.emoji || null, name: p.name, price: p.price, qty: 1 });
    setCart(cart);
    toast("Added to cart: " + p.name);
  }

  function removeFromCart(id) {
    setCart(getCart().filter(function (i) { return i.id !== id; }));
  }

  /* ---------------- Checkout ---------------- */
  function openCheckout() {
    if (!getCart().length) { toast("Your cart is empty.", false); return; }
    if (!getUser()) { openAuth(); return; }
    document.getElementById("modal-checkout").classList.remove("hidden");
    renderOrderSummary();
  }
  function closeCheckout() { document.getElementById("modal-checkout").classList.add("hidden"); }

  function renderOrderSummary() {
    var el = document.getElementById("order-summary");
    var cart = getCart();
    var sub = cartTotal();
    var promoApplied = sessionStorage.getItem("paksquad_promo") === "1";
    var discount = promoApplied ? sub * PROMO_PCT / 100 : 0;
    el.innerHTML =
      cart.map(function (i) { return '<div class="line"><span>' + i.name + ' &times; ' + i.qty + '</span><span>' + money(i.price * i.qty) + '</span></div>'; }).join("") +
      (promoApplied ? '<div class="line"><span>Promo ' + PROMO_CODE + ' (' + PROMO_PCT + '% off)</span><span>-' + money(discount) + '</span></div>' : "") +
      '<div class="line total"><span>Total</span><b>' + money(sub - discount) + '</b></div>';
  }

  /* ---------------- Auth (demo) ---------------- */
  function getUser() {
    try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch (e) { return null; }
  }
  function openAuth() {
    document.getElementById("modal-auth").classList.remove("hidden");
  }
  function closeAuth() { document.getElementById("modal-auth").classList.add("hidden"); }
  function ensureDiscordBadge() {
    if (document.querySelector(".discord-header-badge")) return;
    var nav = document.querySelector(".navbar");
    if (!nav) return;
    // Thin horizontal separator line directly below the brand row.
    if (!document.querySelector(".nav-sep")) {
      var sep = document.createElement("span");
      sep.className = "nav-sep";
      nav.appendChild(sep);
    }
    var rel = window.location.pathname.indexOf("/pages/") !== -1 ? "../" : "";
    var badge = document.createElement("a");
    badge.href = "https://discord.gg/qyzCZ3tN9R";
    badge.target = "_blank";
    badge.className = "discord-header-badge";
    badge.style.cssText = "display:inline-flex;align-items:center;gap:6px;background:#182542;border:1px solid #273860;color:#fff;border-radius:20px;text-decoration:none;padding:4px 10px;font-size:0.72rem;font-weight:700";
    badge.innerHTML =
      '<img src="' + rel + 'assets/icon/paksquad-icon.png" alt="" style="width:16px;height:16px;border-radius:50%;object-fit:cover">' +
      '<span id="discord-online-dot" style="display:inline-block;width:7px;height:7px;border-radius:50%;background:#10b981"></span>' +
      '<span id="discord-badge-text">87 Members • 17 Online</span>';
    nav.appendChild(badge);
  }
  function loadDiscordBadge() {
    var text = document.getElementById("discord-badge-text");
    if (!text) return;
    fetch("/api/discord/members")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return;
        text.textContent = d.total + " Members • " + d.online + " Online";
        var dot = document.getElementById("discord-online-dot");
        if (dot) dot.style.background = d.online > 0 ? "#10b981" : "#6b7280";
      })
      .catch(function () {});
  }
  function addNavIcons() {
    var rel = window.location.pathname.indexOf("/pages/") !== -1 ? "../" : "";
    var icons = {
      accounts: '<img src="' + rel + 'assets/icon/briefcase.png" alt="">',
      gold: '<img src="' + rel + 'assets/icon/osrs-coins.png" alt="">',
      services: '<img src="' + rel + 'assets/icon/maxcape.png" alt="">',
      quests: '<img src="' + rel + 'assets/icon/quest.png" alt="">',
      skills: '<img src="' + rel + 'assets/skills/attack.png" alt="">',
      calculator: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00ff66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="8" y2="11"/><line x1="12" y1="11" x2="12" y2="11"/><line x1="16" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="8" y2="15"/><line x1="12" y1="15" x2="12" y2="15"/><line x1="16" y1="15" x2="16" y2="15"/><line x1="8" y1="19" x2="8" y2="19"/><line x1="12" y1="19" x2="12" y2="19"/><line x1="16" y1="19" x2="16" y2="19"/></svg>',
      reviews: '<svg width="16" height="16" viewBox="0 0 24 24" fill="#ff007f" stroke="#ff007f" stroke-width="1.4" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
    };
    document.querySelectorAll(".nav-links a").forEach(function (a) {
      if (a.querySelector(".nav-ic")) return;
      var key = (a.textContent || "").trim().toLowerCase().split(/\s+/)[0];
      if (!icons[key]) return;
      var span = document.createElement("span");
      span.className = "nav-ic";
      span.innerHTML = icons[key];
      a.insertBefore(span, a.firstChild);
    });
  }
  function updateUserChip() {
    var chip = document.getElementById("user-chip");
    if (!chip) return;
    var u = getUser();
    chip.style.display = "inline-flex";
    if (u) {
      var initials = (u.name || "P").slice(0, 2).toUpperCase();
      var avatar = u.avatarUrl
        ? '<span class="avatar"><img src="' + u.avatarUrl + '" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%"></span>'
        : '<span class="avatar">' + initials + '</span>';
      chip.innerHTML = avatar + u.name;
      chip.title = "Signed in as " + u.name;
      ensureWalletChip();
      ensureOrdersChip();
      ensureChatChip();
      loadWallet();
      loadOrders();
    } else {
      chip.innerHTML = "Login";
      chip.title = "Login";
      // Remove any leftover dropdown menu.
      var oldWrap = document.getElementById("user-menu-wrap");
      if (oldWrap) oldWrap.parentNode.insertBefore(chip, oldWrap), oldWrap.remove();
      var ww = document.getElementById("wallet-wrap");
      if (ww) ww.remove();
      var ow = document.getElementById("orders-wrap");
      if (ow) ow.remove();
      removeChatChip();
    }
  }

  /**
   * Build a small dropdown menu under the user chip with a Logout button.
   * The chip is wrapped in a positioned container so the menu can anchor to it.
   */
  function ensureUserMenu() {
    var chip = document.getElementById("user-chip");
    if (!chip) return null;
    var wrap = document.getElementById("user-menu-wrap");
    if (wrap) return wrap;
    // Wrap the chip in a positioned container.
    var wrapEl = document.createElement("span");
    wrapEl.id = "user-menu-wrap";
    wrapEl.className = "user-menu-wrap";
    chip.parentNode.insertBefore(wrapEl, chip);
    wrapEl.appendChild(chip);

    var dropdown = document.createElement("div");
    dropdown.id = "user-menu-dropdown";
    dropdown.className = "user-menu-dropdown";
    wrapEl.appendChild(dropdown);
    return wrapEl;
  }

  function renderUserMenu() {
    var u = getUser();
    var dd = document.getElementById("user-menu-dropdown");
    if (!dd || !u) return;
    dd.innerHTML =
      '<div class="umd-head">' +
        '<strong>' + (u.name || "PakMember") + '</strong>' +
        (u.email ? '<small>' + u.email + '</small>' : '') +
      '</div>' +
      '<button class="umd-item" data-user-accounts>' +
        '<span>My Accounts</span>' +
        '<small>Manage your listings</small>' +
      '</button>' +
      '<button class="umd-item" data-user-logout>' +
        '<span>Logout</span>' +
      '</button>';
  }

  function toggleUserMenu() {
    var wrap = ensureUserMenu();
    if (!wrap) return;
    var dd = document.getElementById("user-menu-dropdown");
    var isOpen = dd.classList.contains("show");
    closeUserMenu();
    closeWallet();
    closeOrders();
    closeChat();
    if (!isOpen) {
      renderUserMenu();
      dd.classList.add("show");
    }
  }

  function closeUserMenu() {
    var dd = document.getElementById("user-menu-dropdown");
    if (dd) dd.classList.remove("show");
  }

  /* ---------------- Member wallet ---------------- */
  function relAsset(path) {
    return (window.location.pathname.indexOf("/pages/") !== -1 ? "../" : "") + path;
  }

  function ensureWalletChip() {
    if (document.getElementById("wallet-chip")) return;
    var chip = document.getElementById("user-chip");
    if (!chip) return;
    var wrap = document.createElement("span");
    wrap.id = "wallet-wrap";
    wrap.className = "wallet-wrap";
    var btn = document.createElement("button");
    btn.id = "wallet-chip";
    btn.className = "wallet-chip";
    btn.type = "button";
    btn.title = "Your wallet";
    btn.innerHTML =
      '<img src="' + relAsset("assets/icon/wallet.png") + '" alt="Wallet">' +
      '<b id="wallet-balance">$0.00</b>';
    wrap.appendChild(btn);
    var dd = document.createElement("div");
    dd.id = "wallet-dropdown";
    dd.className = "wallet-dropdown";
    dd.innerHTML = '<p class="wd-empty">Loading wallet…</p>';
    wrap.appendChild(dd);
    chip.parentNode.insertBefore(wrap, chip);
  }

  function loadWallet() {
    var balEl = document.getElementById("wallet-balance");
    if (!balEl) return;
    var token = localStorage.getItem("paksquad_token");
    if (!token) { balEl.textContent = "$0.00"; return; }
    fetch("/api/wallet", { headers: { Authorization: "Bearer " + token } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (w) {
        if (!w) return;
        balEl.textContent = "$" + w.balance.toFixed(2);
        var dd = document.getElementById("wallet-dropdown");
        if (dd) dd.innerHTML = buildWalletDropdown(w);
      })
      .catch(function () {});
  }

  function buildWalletDropdown(w) {
    var txns = (w.transactions || []).slice(0, 10);
    var rows = txns.length
      ? txns.map(function (t) {
          var up = t.type === "credit";
          var arrow = up
            ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 15 12 9 18 15"/></svg>'
            : '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';
          var sign = up ? "+$" + t.amount.toFixed(2) : "-$" + t.amount.toFixed(2);
          var date = new Date(t.at);
          var dateStr = !isNaN(date) ? date.toLocaleDateString() : "";
          return '<div class="wd-txn">' +
            '<span class="wd-txn-ic">' + arrow + '</span>' +
            '<span class="wd-txn-txt"><b>' + (t.desc || (up ? "Credit" : "Spend")) + '</b><small>' + dateStr + '</small></span>' +
            '<span class="wd-txn-amt ' + (up ? "up" : "down") + '">' + sign + '</span>' +
          '</div>';
        }).join("")
      : '<p class="wd-empty">No recent transactions found.</p>';
    return '' +
      '<div class="wd-bal">' +
        '<span class="wd-bal-ic"><img src="' + relAsset("assets/icon/wallet.png") + '" alt=""></span>' +
        '<div><small>Available Balance</small><b>$' + w.balance.toFixed(2) + '</b></div>' +
      '</div>' +
      '<div class="wd-spent">' +
        '<span class="wd-spent-ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 15 12 9 18 15"/><polyline points="6 21 12 15 18 21"/></svg></span>' +
        '<div><small>Total Spent</small><b>$' + w.totalSpent.toFixed(2) + '</b></div>' +
      '</div>' +
      '<div class="wd-txns"><div class="wd-txns-head">Recent Transactions</div>' + rows + '</div>';
  }

  function toggleWallet() {
    var dd = document.getElementById("wallet-dropdown");
    if (!dd) return;
    var isOpen = dd.classList.contains("show");
    closeWallet();
    closeOrders();
    closeChat();
    if (!isOpen) {
      dd.classList.add("show");
      loadWallet();
    }
  }

  function closeWallet() {
    var dd = document.getElementById("wallet-dropdown");
    if (dd) dd.classList.remove("show");
  }

  /* ---------------- Member order history ---------------- */
  var MY_ORDERS = null;
  var ORDERS_CAT = "accounts";

  function ensureOrdersChip() {
    if (document.getElementById("orders-chip")) return;
    var walletWrap = document.getElementById("wallet-wrap");
    if (!walletWrap) return;
    var wrap = document.createElement("span");
    wrap.id = "orders-wrap";
    wrap.className = "orders-wrap";
    var btn = document.createElement("button");
    btn.id = "orders-chip";
    btn.className = "orders-chip";
    btn.type = "button";
    btn.title = "Your order history";
    btn.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>' +
      '<span>Orders</span>' +
      '<b id="orders-count">0</b>';
    wrap.appendChild(btn);
    var dd = document.createElement("div");
    dd.id = "orders-dropdown";
    dd.className = "orders-dropdown";
    dd.innerHTML = '<p class="od-empty">Loading orders…</p>';
    wrap.appendChild(dd);
    walletWrap.parentNode.insertBefore(wrap, walletWrap.nextSibling);
  }

  function loadOrders() {
    var countEl = document.getElementById("orders-count");
    if (!countEl) return;
    var token = localStorage.getItem("paksquad_token");
    if (!token) { countEl.textContent = "0"; return; }
    fetch("/api/orders", { headers: { Authorization: "Bearer " + token } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return;
        MY_ORDERS = d.orders || [];
        countEl.textContent = d.total || 0;
        var dd = document.getElementById("orders-dropdown");
        if (dd) dd.innerHTML = buildOrdersDropdown();
      })
      .catch(function () {});
  }

  function buildOrdersDropdown() {
    var total = (MY_ORDERS || []).length;
    var cats = [
      { key: "accounts", label: "Accounts", empty: "No account orders found." },
      { key: "gold", label: "Gold", empty: "No gold orders found." },
      { key: "boosting", label: "Boosting", empty: "No boosting orders found." }
    ];
    var chips = cats.map(function (c) {
      var active = c.key === ORDERS_CAT ? " active" : "";
      return '<button type="button" class="od-cat' + active + '" data-od-cat="' + c.key + '">' + c.label + '</button>';
    }).join("");
    var list = (MY_ORDERS || []).filter(function (o) { return (o.category || "boosting") === ORDERS_CAT; });
    var rows = list.length
      ? list.map(function (o) {
          var items = o.items || [];
          var first = items[0] && (items[0].name || items[0].id) || "Order";
          var date = new Date(o.createdAt);
          var dateStr = !isNaN(date) ? date.toLocaleDateString() : "";
          var status = (o.status || "pending").toLowerCase();
          var statusBadge = status === "completed"
            ? '<span class="od-status od-st-ok">Done</span>'
            : status === "refunded"
              ? '<span class="od-status od-st-ref">Refunded</span>'
              : '<span class="od-status od-st-pend">Pending</span>';
          return '<div class="od-row">' +
            '<span class="od-row-ic"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>' +
            '<span class="od-row-txt"><b>' + first + '</b><small>' + dateStr + ' · ' + items.length + ' item' + (items.length === 1 ? "" : "s") + ' · $' + (Number(o.total) || 0).toFixed(2) + '</small>' + statusBadge + '</span>' +
            '<span class="od-row-amt">$' + (Number(o.total) || 0).toFixed(2) + '</span>' +
          '</div>';
        }).join("")
      : '<p class="od-empty">' + (cats.filter(function (c) { return c.key === ORDERS_CAT; })[0] || cats[0]).empty + '</p>';
    var clearBtn = total
      ? '<button type="button" class="od-clear" data-od-clear>Clear History</button>'
      : "";
    return '' +
      '<div class="od-head">' +
        '<span class="od-head-ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg></span>' +
        '<div><b>Order History</b><small>' + total + ' Total Orders</small></div>' +
      '</div>' +
      '<div class="od-cats">' + chips + '</div>' +
      '<div class="od-list">' + rows + '</div>' +
      '<div class="od-foot">' + clearBtn + '</div>';
  }

  function toggleOrders() {
    var dd = document.getElementById("orders-dropdown");
    if (!dd) return;
    var isOpen = dd.classList.contains("show");
    closeOrders();
    closeWallet();
    closeUserMenu();
    closeChat();
    if (!isOpen) {
      dd.classList.add("show");
      loadOrders();
    }
  }

  function closeOrders() {
    var dd = document.getElementById("orders-dropdown");
    if (dd) dd.classList.remove("show");
  }

  /* ---------------- Customer ↔ staff chat ---------------- */
  var CHAT_STAFF_THREAD = null;
  var CHAT_POLL = null;

  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function ensureChatChip() {
    if (document.getElementById("chat-wrap")) return;
    var walletWrap = document.getElementById("wallet-wrap");
    if (!walletWrap) return;
    var wrap = document.createElement("span");
    wrap.id = "chat-wrap";
    wrap.className = "chat-wrap";
    var btn = document.createElement("button");
    btn.id = "chat-chip";
    btn.className = "chat-chip";
    btn.type = "button";
    btn.title = "Chat with staff";
    btn.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' +
      '<b id="chat-unread">0</b>';
    wrap.appendChild(btn);
    var dd = document.createElement("div");
    dd.id = "chat-dropdown";
    dd.className = "chat-dropdown";
    dd.innerHTML = '<p class="chat-empty">Loading chat…</p>';
    wrap.appendChild(dd);
    walletWrap.parentNode.insertBefore(wrap, walletWrap);
  }

  function removeChatChip() {
    var wrap = document.getElementById("chat-wrap");
    if (wrap) wrap.remove();
  }

  function refreshMe() {
    var token = localStorage.getItem("paksquad_token");
    if (!token) return Promise.resolve();
    return fetch("/api/auth/me", { headers: { Authorization: "Bearer " + token } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (user) {
        if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
        return user;
      })
      .catch(function () { return null; });
  }

  function chatToken() {
    return localStorage.getItem("paksquad_token");
  }

  function chatIsStaff() {
    var u = getUser();
    return Boolean(u && u.role === "staff");
  }

  function loadChat() {
    var token = chatToken();
    var dd = document.getElementById("chat-dropdown");
    if (!token || !dd) return;
    if (chatIsStaff()) {
      if (CHAT_STAFF_THREAD) loadStaffThread(CHAT_STAFF_THREAD);
      else loadStaffThreads();
    } else {
      fetch("/api/chat", { headers: { Authorization: "Bearer " + token } })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (!d) return;
          var unreadEl = document.getElementById("chat-unread");
          if (unreadEl) unreadEl.textContent = d.unread || 0;
          renderCustomerChat(d);
        })
        .catch(function () {});
    }
  }

  function scrollChatToBottom() {
    var body = document.querySelector("#chat-dropdown .chat-body");
    if (body) body.scrollTop = body.scrollHeight;
  }

  function renderCustomerChat(d) {
    var dd = document.getElementById("chat-dropdown");
    if (!dd) return;
    var curInput = document.getElementById("chat-msg-input");
    var focused = curInput && document.activeElement === curInput;
    var draft = curInput ? curInput.value : "";
    if (focused && draft) return;
    var msgs = (d.messages || []).map(function (m) {
      var mine = m.senderRole === "user";
      return '<div class="chat-msg ' + (mine ? "mine" : "theirs") + '">' +
        '<b>' + (mine ? "You" : (m.name || "Staff")) + "</b>" +
        "<p>" + escHtml(m.text) + "</p>" +
        "<small>" + new Date(m.at).toLocaleTimeString() + "</small>" +
      "</div>";
    }).join("") || '<p class="chat-empty">No messages yet. Say hi to our staff!</p>';
    dd.innerHTML =
      '<div class="chat-head">' +
        '<span class="chat-head-ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span>' +
        "<div><b>Chat with Staff</b><small>" + (d.messages || []).length + " messages</small></div>" +
      "</div>" +
      '<div class="chat-body">' + msgs + "</div>" +
      '<div class="chat-input"><input type="text" id="chat-msg-input" placeholder="Type a message…" maxlength="1000"><button type="button" data-chat-send>Send</button></div>';
    var newInput = document.getElementById("chat-msg-input");
    if (newInput && draft) newInput.value = draft;
    if (focused && newInput) newInput.focus();
    scrollChatToBottom();
  }

  function loadStaffThreads() {
    var token = chatToken();
    fetch("/api/chat/staff", { headers: { Authorization: "Bearer " + token } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return;
        var unreadEl = document.getElementById("chat-unread");
        if (unreadEl) unreadEl.textContent = d.totalUnread || 0;
        renderStaffThreads(d.threads || []);
      })
      .catch(function () {});
  }

  function renderStaffThreads(threads) {
    var dd = document.getElementById("chat-dropdown");
    if (!dd) return;
    var rows = threads.length
      ? threads.map(function (t) {
          var unread = t.unread > 0 ? '<span class="chat-unread-badge">' + t.unread + "</span>" : "";
          return '<div class="chat-thread" data-chat-thread="' + t.threadId + '">' +
            '<span class="chat-thread-av">' + escHtml((t.customerName || "C").slice(0, 2).toUpperCase()) + "</span>" +
            '<span class="chat-thread-txt"><b>' + escHtml(t.customerName) + "</b><small>" + escHtml(t.lastText || "No messages") + "</small></span>" +
            unread +
          "</div>";
        }).join("")
      : '<p class="chat-empty">No customer chats yet.</p>';
    dd.innerHTML =
      '<div class="chat-head">' +
        '<span class="chat-head-ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span>' +
        "<div><b>Staff Inbox</b><small>" + threads.length + " threads</small></div>" +
      "</div>" +
      '<div class="chat-body">' + rows + "</div>";
  }

  function loadStaffThread(threadId) {
    var token = chatToken();
    fetch("/api/chat/staff/" + encodeURIComponent(threadId), { headers: { Authorization: "Bearer " + token } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d) renderStaffThread(d); })
      .catch(function () {});
  }

  function renderStaffThread(d) {
    var dd = document.getElementById("chat-dropdown");
    if (!dd) return;
    var curInput = document.getElementById("chat-msg-input");
    var focused = curInput && document.activeElement === curInput;
    var draft = curInput ? curInput.value : "";
    if (focused && draft) return;
    var msgs = (d.messages || []).map(function (m) {
      var staff = m.senderRole === "staff";
      return '<div class="chat-msg ' + (staff ? "mine" : "theirs") + '">' +
        "<b>" + (staff ? (m.name || "Staff") : m.name || "Customer") + "</b>" +
        "<p>" + escHtml(m.text) + "</p>" +
        "<small>" + new Date(m.at).toLocaleTimeString() + "</small>" +
      "</div>";
    }).join("") || '<p class="chat-empty">No messages in this thread.</p>';
    dd.innerHTML =
      '<div class="chat-head">' +
        '<button type="button" class="chat-back" data-chat-back>← All threads</button>' +
        '<span class="chat-head-ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span>' +
        "<div><b>Customer</b><small>" + (d.messages || []).length + " messages</small></div>" +
      "</div>" +
      '<div class="chat-body">' + msgs + "</div>" +
      '<div class="chat-input"><input type="text" id="chat-msg-input" placeholder="Reply…" maxlength="1000"><button type="button" data-chat-send>Send</button></div>';
    var newInput = document.getElementById("chat-msg-input");
    if (newInput && draft) newInput.value = draft;
    if (focused && newInput) newInput.focus();
    scrollChatToBottom();
  }

  function sendChatMessage() {
    var input = document.getElementById("chat-msg-input");
    var text = (input && input.value.trim()) || "";
    if (!text) return;
    var token = chatToken();
    var url = chatIsStaff() && CHAT_STAFF_THREAD
      ? "/api/chat/staff/" + encodeURIComponent(CHAT_STAFF_THREAD)
      : "/api/chat";
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify({ text: text })
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return;
        if (input) input.value = "";
        loadChat();
      })
      .catch(function () {});
  }

  function toggleChat() {
    var dd = document.getElementById("chat-dropdown");
    if (!dd) return;
    var isOpen = dd.classList.contains("show");
    closeChat();
    closeWallet();
    closeOrders();
    closeUserMenu();
    if (!isOpen) {
      refreshMe().then(function () {
        if (!document.getElementById("chat-dropdown")) return;
        dd.classList.add("show");
        loadChat();
      });
      startChatPoll();
    }
  }

  function closeChat() {
    var dd = document.getElementById("chat-dropdown");
    if (dd) dd.classList.remove("show");
    stopChatPoll();
  }

  function startChatPoll() {
    stopChatPoll();
    CHAT_POLL = setInterval(function () {
      var dd = document.getElementById("chat-dropdown");
      if (!dd || !dd.classList.contains("show")) { stopChatPoll(); return; }
      loadChat();
    }, 5000);
  }

  function stopChatPoll() {
    if (CHAT_POLL) { clearInterval(CHAT_POLL); CHAT_POLL = null; }
  }

  /* ---------------- Logout confirm modal ---------------- */
  function openLogoutConfirm() {
    closeUserMenu();
    // Reuse the standard overlay for dimming the page.
    var overlay = document.getElementById("overlay");
    if (overlay) overlay.classList.add("show");

    var modal = document.createElement("div");
    modal.className = "modal";
    modal.id = "modal-logout-confirm";
    modal.innerHTML =
      '<div class="modal-card" style="max-width:380px; text-align:center">' +
        '<div class="icon" style="margin:0 auto 14px; width:52px; height:52px; font-size:1.6rem">👋</div>' +
        '<h2>Are you sure?</h2>' +
        '<p class="sub">You are about to sign out of PakSquad.</p>' +
        '<div style="display:flex; gap:10px; margin-top:8px;">' +
          '<button class="btn btn-ghost btn-lg" style="flex:1" data-logout-no>No, stay</button>' +
          '<button class="btn btn-danger btn-lg" style="flex:1" data-logout-yes>Yes, logout</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
  }

  function closeLogoutConfirm() {
    var modal = document.getElementById("modal-logout-confirm");
    if (modal) modal.remove();
    var overlay = document.getElementById("overlay");
    if (overlay) overlay.classList.remove("show");
  }

  function doLogout() {
    closeLogoutConfirm();
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem("paksquad_token");
    updateUserChip();
    toast("Signed out.");
  }

  /* ---------------- Clear order history confirm ---------------- */
  function openClearHistoryConfirm() {
    closeOrders();
    var overlay = document.getElementById("overlay");
    if (overlay) overlay.classList.add("show");

    var modal = document.createElement("div");
    modal.className = "modal";
    modal.id = "modal-clear-history";
    modal.innerHTML =
      '<div class="modal-card" style="max-width:380px; text-align:center">' +
        '<div class="icon" style="margin:0 auto 14px; width:52px; height:52px; font-size:1.6rem">🗑️</div>' +
        '<h2>Clear order history?</h2>' +
        '<p class="sub">Your order history will be permanently deleted from the site. This cannot be undone.</p>' +
        '<div style="display:flex; gap:10px; margin-top:8px;">' +
          '<button class="btn btn-ghost btn-lg" style="flex:1" data-clear-history-no>Cancel</button>' +
          '<button class="btn btn-danger btn-lg" style="flex:1" data-clear-history-yes>Yes, clear</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
  }

  function closeClearHistoryConfirm() {
    var modal = document.getElementById("modal-clear-history");
    if (modal) modal.remove();
    var overlay = document.getElementById("overlay");
    if (overlay) overlay.classList.remove("show");
  }

  function doClearOrderHistory() {
    closeClearHistoryConfirm();
    var token = localStorage.getItem("paksquad_token");
    if (!token) { toast("Login required.", false); return; }
    fetch("/api/orders", {
      method: "DELETE",
      headers: { Authorization: "Bearer " + token }
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) { toast("Could not clear history.", false); return; }
        MY_ORDERS = [];
        var countEl = document.getElementById("orders-count");
        if (countEl) countEl.textContent = "0";
        var dd = document.getElementById("orders-dropdown");
        if (dd) dd.innerHTML = buildOrdersDropdown();
        toast("Order history cleared.");
      })
      .catch(function () { toast("Could not clear history.", false); });
  }

  /* ---------------- Product rendering helpers ---------------- */
  function effPrice(id, base) {
    return (window.PakOwner && window.PakOwner.effPrice) ? window.PakOwner.effPrice(id, base) : base;
  }

  function priceHtml(p) {
    var pr = effPrice(p.id, p.price);
    if (pr <= 0) return '<small>Contact us</small>';
    var small = p.per === "from" ? "from" : (p.per ? "per " + p.per : "each");
    return '<span class="price-val" data-edit-price="' + p.id + '">' + money(pr) + "</span><small>" + small + "</small>";
  }

  function resolveImgUrl(url) {
    if (!url) return '';
    if (url.indexOf('http') === 0 || url.indexOf('data:') === 0) return url;
    if (url.indexOf('/') === 0) {
      if (window.location.pathname.indexOf('/pages/') !== -1) {
        return '..' + url;
      }
    }
    return url;
  }

  function productCard(p) {
    var btn = p.soldOut
      ? '<button class="btn btn-ghost btn-sm" disabled style="opacity:.5;cursor:not-allowed">Sold Out</button>'
      : '<button class="btn btn-primary btn-sm add" data-id="' + p.id + '">Add to Cart</button>';
    var thumb = p.img
      ? '<img src="' + resolveImgUrl(p.img) + '" alt="' + p.name + ' icon" loading="lazy">'
      : p.emoji;
    return '<div class="product' + (p.hot ? " hot" : "") + '">' +
      '<div class="thumb">' + thumb + '</div>' +
      '<div class="body">' +
      '<span class="tag">' + p.tag + '</span>' +
      '<h3>' + p.name + '</h3>' +
      '<p class="desc">' + p.desc + '</p>' +
      '<div class="foot"><span class="price">' + priceHtml(p) + '</span>' + btn + '</div>' +
      '</div></div>';
  }

  /* ---------------- Product page rendering ---------------- */
  var SERVICE_OPTIONS = {
    "svc-ba": {
      id: "svc-ba",
      name: "Barbarian Assault",
      tag: "MINIGAMES",
      desc: "Click to view pricing",
      img: "/assets/services_icon/minigames_icon/barbarian_assault.png",
      options: [
        {
          id: "ba-torso",
          name: "Fighter Torso",
          price: 10.00,
          unit: "per item",
          img: "/assets/services_icon/ba_icon/fighter_torso.png",
          detail: "Unlocks the iconic Fighter Torso body armor (Requires 375 pts in all roles + Queen kill)"
        },
        {
          id: "ba-skirt",
          name: "Skirt",
          price: 9.00,
          unit: "per item",
          img: "/assets/services_icon/ba_icon/penance_skirt.png",
          detail: "Obtains the Penance Skirt reward from Barbarian Assault"
        },
        {
          id: "ba-hat",
          name: "Hat",
          price: 5.00,
          unit: "per item",
          img: "/assets/services_icon/ba_icon/fighter_hat.png",
          detail: "Obtains your choice of Penance Hat (Fighter, Runner, Healer, Attacker or Ranger hat)"
        },
        {
          id: "ba-gloves",
          name: "Gloves",
          price: 3.60,
          unit: "per item",
          img: "/assets/services_icon/ba_icon/penance_gloves.png",
          detail: "Obtains the Penance Gloves reward (Reduces weight by 4.5kg)"
        },
        {
          id: "ba-boots",
          name: "Boots",
          price: 2.40,
          unit: "per item",
          img: "/assets/services_icon/ba_icon/runner_boots.png",
          detail: "Obtains the Runner Boots reward (+2 Prayer bonus)"
        },
        {
          id: "ba-round",
          name: "Price per round",
          price: 1.00,
          unit: "per item",
          img: "/assets/services_icon/ba_icon/queen_kill.png",
          detail: "Single Queen Kill or 1 round of Barbarian Assault ($1.00 per Queen kill / round)"
        },
        {
          id: "ba-elite-diary",
          name: "Elite Diary - 35m each",
          price: 28.00,
          unit: "per item",
          img: "/assets/services_icon/ba_icon/elite_diary.png",
          detail: "We will do all 5600 points in each role for Kandarin Elite Diary requirement from 0"
        }
      ]
    },
    "svc-wt": {
      id: "svc-wt",
      name: "Wintertodt",
      tag: "MINIGAMES",
      desc: "Fast Firemaking XP, Pyromancer outfit & supply crates from Wintertodt boss",
      img: "/assets/services_icon/minigames_icon/wintertodt.png",
      options: [
        {
          id: "wt-pyro",
          name: "Pyromancer Outfit",
          price: 14.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/pyromancer_outfit.png",
          detail: "Full Pyromancer set (Hat, Garb, Robe, Boots) granting +2.5% bonus Firemaking XP"
        },
        {
          id: "wt-kc",
          name: "Wintertodt KC",
          price: 0.07,
          unit: "per kill",
          img: "/assets/services_icon/minigames_icon/wintertodt.png",
          detail: "Individual Wintertodt kill count runs for supply crates, pet & Tome of Fire chance"
        },
        {
          id: "wt-tome",
          name: "Tome of Fire / Pet Farm",
          price: 35.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/tome_of_fire.png",
          detail: "Dedicated points & supply crate farming for Tome of Fire or Phoenix pet"
        },
        {
          id: "wt-99fm",
          name: "1 to 99 Firemaking via Wintertodt",
          price: 74.99,
          unit: "per item",
          img: "/assets/skills/firemaking.png",
          detail: "Complete 1-99 Firemaking service done at Wintertodt, keeping all loot crates and rewards"
        }
      ]
    },
    "svc-wg": {
      id: "svc-wg",
      name: "Warrior Guild",
      tag: "MINIGAMES",
      desc: "Defenders unlock from Bronze to Dragon",
      img: "/assets/services_icon/minigames_icon/warrior_guild.png",
      options: [
        {
          id: "wg-rune",
          name: "None to Rune Defender",
          price: 6.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/rune_defender.png",
          detail: "Token farming & Cyclops kills from Bronze Defender up to Rune Defender"
        },
        {
          id: "wg-dragon",
          name: "None to Dragon Defender",
          price: 8.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/dragon_defender.png",
          detail: "Token farming & basement Cyclops kills up to Dragon Defender"
        },
        {
          id: "wg-extra-dragon",
          name: "Extra Dragon Defenders",
          price: 1.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/dragon_defender.png",
          detail: "Additional Dragon Defender placeholders"
        },
        {
          id: "wg-tokens",
          name: "100 Warrior Guild Tokens",
          price: 0.10,
          unit: "per item",
          img: "/assets/services_icon/options_icon/wg_tokens.png",
          detail: "Warrior Guild token farming via Animated Armour"
        }
      ]
    },
    "svc-tf": {
      id: "svc-tf",
      name: "Tithe Farm Items",
      tag: "MINIGAMES",
      desc: "Farmer's outfit, Seed Box, Herb Sack & Gricoller's can",
      img: "/assets/services_icon/minigames_icon/tithe_farm.png",
      options: [
        {
          id: "tf-outfit",
          name: "Farming Outfit",
          price: 16.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/farming_outfit.png",
          detail: "Full Farmer's outfit (+2.5% Farming XP bonus)"
        },
        {
          id: "tf-seedbox",
          name: "Seed Box",
          price: 10.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/seed_box.png",
          detail: "Holds 6 types of seeds in 1 inventory slot"
        },
        {
          id: "tf-herbsack",
          name: "Herb Sack",
          price: 10.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/herb_sack.png",
          detail: "Holds up to 420 grimy herbs (30 of 14 types)"
        },
        {
          id: "tf-can",
          name: "Gricoller's Can",
          price: 8.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/gricollers_can.png",
          detail: "Unlimited watering can for farming crops"
        }
      ]
    },
    "svc-tp": {
      id: "svc-tp",
      name: "Tempoross",
      tag: "MINIGAMES",
      desc: "Harpoons, Spirit Angler outfit, Fish Barrel & KC",
      img: "/assets/services_icon/minigames_icon/tempoross.png",
      options: [
        {
          id: "tp-reg-harpoon",
          name: "Regular Harpoon Runs",
          price: 0.07,
          unit: "per item",
          img: "/assets/services_icon/options_icon/harpoon.png",
          detail: "Standard Tempoross kill run using regular harpoon"
        },
        {
          id: "tp-dragon-harpoon",
          name: "Dragon/Crystal Harpoon",
          price: 0.06,
          unit: "per item",
          img: "/assets/services_icon/options_icon/dragon_harpoon.png",
          detail: "Fast Tempoross kill run using Dragon or Crystal Harpoon"
        },
        {
          id: "tp-infernal-harpoon",
          name: "Infernal Harpoon",
          price: 0.06,
          unit: "per item",
          img: "/assets/services_icon/options_icon/infernal_harpoon.png",
          detail: "High efficiency Tempoross kill run with Infernal Harpoon"
        },
        {
          id: "tp-solo",
          name: "Tempoross KC Solo",
          price: 0.20,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/tempoross.png",
          detail: "Solo method runs for maximum reward permits per game (8-10 points per run)"
        },
        {
          id: "tp-mass",
          name: "Tempoross KC Mass",
          price: 0.10,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/tempoross.png",
          detail: "Fast mass world Tempoross kill count runs"
        }
      ]
    },
    "svc-bh": {
      id: "svc-bh",
      name: "Bounty Hunter",
      tag: "MINIGAMES",
      desc: "Bounty Hunter kills and emblem upgrades",
      img: "/assets/services_icon/minigames_icon/bounty_hunter.png",
      options: [
        {
          id: "bh-main",
          name: "Main",
          price: 0.40,
          unit: "per item",
          img: "/assets/services_icon/options_icon/bh_emblem.png",
          detail: "Bounty Hunter target kills on Main account builds ($0.40 per kill)"
        },
        {
          id: "bh-pure",
          name: "Pure",
          price: 0.50,
          unit: "per item",
          img: "/assets/services_icon/options_icon/bh_emblem.png",
          detail: "Bounty Hunter target kills on Pure account builds ($0.50 per kill)"
        },
        {
          id: "bh-zerker",
          name: "Zerker",
          price: 0.50,
          unit: "per item",
          img: "/assets/services_icon/options_icon/bh_emblem.png",
          detail: "Bounty Hunter target kills on Zerker account builds ($0.50 per kill)"
        }
      ]
    },
    "svc-gotr": {
      id: "svc-gotr",
      name: "Guardians of the Rift",
      tag: "MINIGAMES",
      desc: "Abyssal outfit, needle, lantern & Runecraft points",
      img: "/assets/services_icon/minigames_icon/guardians_of_the_rift.png",
      options: [
        {
          id: "gotr-outfit",
          name: "Full Abyssal Robes Set",
          price: 25.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/guardians_of_the_rift.png",
          detail: "Full Abyssal outfit (Hat, Top, Robe, Boots) granting +60% bonus runes per craft"
        },
        {
          id: "gotr-needle",
          name: "Abyssal Needle",
          price: 15.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/guardians_of_the_rift.png",
          detail: "Unlocks Abyssal Needle to craft the Colossal Pouch"
        },
        {
          id: "gotr-lantern",
          name: "Abyssal Lantern",
          price: 18.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/guardians_of_the_rift.png",
          detail: "Unlocks Abyssal Lantern for GOTR bonuses"
        },
        {
          id: "gotr-kc",
          name: "Rift Search / Points Farm",
          price: 0.15,
          unit: "per point",
          img: "/assets/services_icon/minigames_icon/guardians_of_the_rift.png",
          detail: "Elemental & Catalytic points farm for Rewards Search"
        }
      ]
    },
    "svc-pc": {
      id: "svc-pc",
      name: "Pest Control",
      tag: "MINIGAMES",
      desc: "Full Void Knight outfit & Elite upgrade",
      img: "/assets/services_icon/minigames_icon/pest_control.png",
      options: [
        {
          id: "pc-void",
          name: "Full Void Knight Set",
          price: 12.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/pest_control.png",
          detail: "Full Void Knight outfit with choice of helm (Melee, Range, or Mage)"
        },
        {
          id: "pc-elite",
          name: "Elite Void Upgrade",
          price: 8.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/pest_control.png",
          detail: "Upgrade Void Top & Robes to Elite Void (+2.5% damage bonus)"
        },
        {
          id: "pc-extra-helm",
          name: "Extra Void Helm",
          price: 3.50,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/pest_control.png",
          detail: "Additional Void Knight Helm (Melee, Range, or Mage)"
        },
        {
          id: "pc-points",
          name: "Pest Control Points",
          price: 0.016,
          unit: "per point",
          img: "/assets/services_icon/minigames_icon/pest_control.png",
          detail: "Pest Control points farmed towards Void & Elite gear ($0.016 per point)"
        }
      ]
    },
    "svc-tb": {
      id: "svc-tb",
      name: "Trouble Brewing",
      tag: "MINIGAMES",
      desc: "The Stuff, naval outfit & reward unlocks",
      img: "/assets/services_icon/minigames_icon/trouble_brewing.png",
      options: [
        {
          id: "tb-stuff",
          name: "The Stuff",
          price: 8.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/trouble_brewing.png",
          detail: "The Stuff — the brew essence used for all Trouble Brewing rewards"
        },
        {
          id: "tb-naval-shirt",
          name: "Naval Shirt",
          price: 5.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/trouble_brewing.png",
          detail: "Naval Shirt reward from Trouble Brewing"
        },
        {
          id: "tb-navy-slacks",
          name: "Navy Slacks",
          price: 5.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/trouble_brewing.png",
          detail: "Navy Slacks reward from Trouble Brewing"
        },
        {
          id: "tb-tricorn",
          name: "Tricorn Hat (Colour Choice)",
          price: 6.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/trouble_brewing.png",
          detail: "Tricorn Hat in your choice of colour from Trouble Brewing"
        },
        {
          id: "tb-rum",
          name: "Rum Teleport",
          price: 4.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/trouble_brewing.png",
          detail: "Rum to teleport to Trouble Brewing from the bank"
        }
      ]
    },
    "svc-cw": {
      id: "svc-cw",
      name: "Castle Wars",
      tag: "MINIGAMES",
      desc: "Castle Wars points, gold tickets & full completion",
      img: "/assets/services_icon/minigames_icon/castle_wars.png",
      options: [
        {
          id: "cw-points",
          name: "Castle Wars Points",
          price: 0.0542,
          unit: "per point",
          img: "/assets/services_icon/minigames_icon/castle_wars.png",
          detail: "Castle Wars points farmed for gold tickets & rewards ($0.0542 per point)"
        },
        {
          id: "cw-full",
          name: "Full Castle Wars Completion",
          price: 300.00,
          unit: "per completion",
          img: "/assets/services_icon/minigames_icon/castle_wars.png",
          detail: "Complete full Castle Wars unlock — all tickets, armour & rewards ($300)"
        }
      ]
    },
    "svc-barrows": {
      id: "svc-barrows",
      name: "Barrows Minigame",
      tag: "MINIGAMES",
      desc: "Barrows chest runs & armour sets",
      img: "/assets/services_icon/minigames_icon/barrows.png",
      options: [
        {
          id: "barrows-set",
          name: "1 Barrows Armour Set",
          price: 50.00,
          unit: "per set",
          img: "/assets/services_icon/minigames_icon/barrows.png",
          detail: "One full Barrows armour set of your choice ($50)"
        }
      ]
    },
    "svc-vm": {
      id: "svc-vm",
      name: "Volcanic Mine",
      tag: "MINIGAMES",
      desc: "Teleport tablets, ore rewards & Mining XP boosts",
      img: "/assets/services_icon/cat_icon/volcanic_mine.png",
      options: [
        {
          id: "vm-tablet",
          name: "Volcanic Mine Teleport Tablet",
          price: 6.00,
          unit: "per item",
          img: "/assets/services_icon/cat_icon/volcanic_mine.png",
          detail: "Volcanic Mine teleport tablet unlocked from the shop"
        },
        {
          id: "vm-ore-rewards",
          name: "Ore Rewards",
          price: 10.00,
          unit: "per item",
          img: "/assets/services_icon/cat_icon/volcanic_mine.png",
          detail: "Volcanic Mine ore reward unlocks from points"
        },
        {
          id: "vm-xp-boost",
          name: "Mining XP Boost",
          price: 12.00,
          unit: "per item",
          img: "/assets/services_icon/cat_icon/volcanic_mine.png",
          detail: "Volcanic Mine Mining XP boost service"
        }
      ]
    },
    "svc-nmz": {
      id: "svc-nmz",
      name: "Nightmare Zone (NMZ)",
      tag: "MINIGAMES",
      desc: "NMZ points boost & item imbues",
      img: "/assets/services_icon/minigames_icon/nightmare_zone.png",
      options: [
        {
          id: "nmz-1m",
          name: "1,000,000 NMZ Points",
          price: 3.00,
          unit: "per 1M pts",
          img: "/assets/services_icon/minigames_icon/nightmare_zone.png",
          detail: "1M Nightmare Zone points for item imbues & herb boxes"
        },
        {
          id: "nmz-imbue",
          name: "Item Imbue Run",
          price: 2.50,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/nightmare_zone.png",
          detail: "Imbue any ring, Slayer helm, or Salve amulet at NMZ"
        }
      ]
    },
    "svc-graceful": {
      id: "svc-graceful",
      name: "Full Graceful Outfit",
      tag: "MINIGAMES",
      desc: "Full Graceful set from rooftop agility courses",
      img: "/assets/services_icon/minigames_icon/graceful_outfit.png",
      options: [
        {
          id: "grace-full",
          name: "Full Graceful Set (260 Marks)",
          price: 20.00,
          unit: "per set",
          img: "/assets/services_icon/minigames_icon/graceful_outfit.png",
          detail: "Complete 6-piece Graceful set (-25kg weight + 30% run energy restore rate)"
        },
        {
          id: "grace-recolour",
          name: "Graceful Recolour (90 Marks)",
          price: 8.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/graceful_outfit.png",
          detail: "Recolour your Graceful set in Ardougne, Brimhaven, Hosidius, Piscarilius, Shayzien, Lovakengj or Dark Blue"
        }
      ]
    },
    "svc-bf": {
      id: "svc-bf",
      name: "Blast Furnace",
      tag: "MINIGAMES",
      desc: "Coal bag, Ice gloves & Smithing service",
      img: "/assets/services_icon/minigames_icon/blast_furnace.png",
      options: [
        {
          id: "bf-coalbag",
          name: "Coal Bag (100 Golden Nuggets)",
          price: 7.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/coal_bag.png",
          detail: "Obtains Coal Bag to hold 27-36 extra coal for Smithing"
        },
        {
          id: "bf-icegloves",
          name: "Ice Gloves",
          price: 4.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/ice_gloves.png",
          detail: "Ice Gloves from Ice Queen for instant bar retrieval"
        }
      ]
    },
    "svc-mh": {
      id: "svc-mh",
      name: "Mahogany Homes",
      tag: "MINIGAMES",
      desc: "Plank Sack, Carpenter outfit & Amy's Saw",
      img: "/assets/services_icon/minigames_icon/mahogany_homes.png",
      options: [
        {
          id: "mh-planksack",
          name: "Plank Sack",
          price: 12.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/plank_sack.png",
          detail: "Plank Sack holding 28 planks for Construction"
        },
        {
          id: "mh-outfit",
          name: "Carpenter Outfit",
          price: 18.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/carpenters_outfit.png",
          detail: "Full Carpenter set granting +2.5% Construction XP"
        },
        {
          id: "mh-saw",
          name: "Amy's Saw",
          price: 8.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/amys_saw.png",
          detail: "Equippable saw saving 1 inventory space"
        }
      ]
    },
    "svc-rd": {
      id: "svc-rd",
      name: "Rogues' Den",
      tag: "MINIGAMES",
      desc: "Full Rogue Outfit for 2x pickpocketing loot",
      img: "/assets/services_icon/minigames_icon/rogues_den.png",
      options: [
        {
          id: "rd-full",
          name: "Full Rogue Outfit",
          price: 6.00,
          unit: "per set",
          img: "/assets/services_icon/options_icon/rogue_outfit.png",
          detail: "Complete Rogue outfit (5 pieces) for 100% chance at 2x pickpocket loot"
        }
      ]
    },
    "svc-ma": {
      id: "svc-ma",
      name: "Mage Arena I & II",
      tag: "MINIGAMES",
      desc: "God capes and Imbued God Capes unlocked",
      img: "/assets/services_icon/minigames_icon/mage_arena.png",
      options: [
        {
          id: "ma-cape1",
          name: "Mage Arena I Cape",
          price: 3.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/god_cape.png",
          detail: "God cape unlock from Kolodion at Mage Arena"
        },
        {
          id: "ma-cape2",
          name: "Mage Arena II Imbued Cape",
          price: 6.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/god_cape.png",
          detail: "Imbued God Cape (+2% Magic Damage bonus)"
        }
      ]
    },
    "svc-chompy": {
      id: "svc-chompy",
      name: "Chompy Bird Hunting",
      tag: "MINIGAMES",
      desc: "Chompy kills for Western Diaries & Hats",
      img: "/assets/services_icon/minigames_icon/chompy_bird.png",
      options: [
        {
          id: "chompy-300",
          name: "300 Chompy Kills (Western Hard)",
          price: 6.00,
          unit: "per package",
          img: "/assets/services_icon/options_icon/chompy_chick.png",
          detail: "300 Chompy bird kills for Western Provinces Hard Diary"
        },
        {
          id: "chompy-1000",
          name: "1,000 Chompy Kills (Western Elite)",
          price: 18.00,
          unit: "per package",
          img: "/assets/services_icon/options_icon/chompy_chick.png",
          detail: "1,000 Chompy bird kills for Western Provinces Elite Diary & Pet chance"
        }
      ]
    },
    "svc-sw": {
      id: "svc-sw",
      name: "Soul Wars",
      tag: "MINIGAMES",
      desc: "Zeal tokens & reward crates",
      img: "/assets/services_icon/minigames_icon/soul_wars.png",
      options: [
        {
          id: "sw-zeal-100",
          name: "100 Zeal Tokens",
          price: 5.00,
          unit: "per 100 zeal",
          img: "/assets/services_icon/options_icon/zeal_token.png",
          detail: "100 Zeal tokens for combat XP, pet & spoil crates"
        },
        {
          id: "sw-points",
          name: "Soul Wars Points",
          price: 0.05,
          unit: "per point",
          img: "/assets/services_icon/minigames_icon/soul_wars.png",
          detail: "Soul Wars points farmed ($0.05 per point)"
        }
      ]
    },
    "svc-pp": {
      id: "svc-pp",
      name: "Pyramid Plunder",
      tag: "MINIGAMES",
      desc: "Pharaoh's sceptre farming & Thieving XP",
      img: "/assets/services_icon/minigames_icon/pyramid_plunder.png",
      options: [
        {
          id: "pp-sceptre",
          name: "Pharaoh's Sceptre Farm",
          price: 14.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/pharaohs_sceptre.png",
          detail: "Golden chest farming in Pyramid Plunder until Pharaoh's Sceptre drops"
        }
      ]
    },
    "svc-mlm": {
      id: "svc-mlm",
      name: "Motherlode Mine",
      tag: "MINIGAMES",
      desc: "Prospector outfit, Coal bag & Gem bag",
      img: "/assets/services_icon/minigames_icon/motherlode_mine.png",
      options: [
        {
          id: "mlm-prospector",
          name: "Prospector Outfit",
          price: 12.00,
          unit: "per set",
          img: "/assets/services_icon/options_icon/prospector_outfit.png",
          detail: "Full Prospector outfit (180 Golden Nuggets) for +2.5% Mining XP & Falador Hard Diary"
        },
        {
          id: "mlm-coalbag",
          name: "Coal Bag",
          price: 7.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/coal_bag.png",
          detail: "Coal Bag (100 Golden Nuggets) for Smithing"
        }
      ]
    },
    "svc-mta": {
      id: "svc-mta",
      name: "Mage Training Arena",
      tag: "MINIGAMES",
      desc: "Master Wand, Infinity Robes & Mage Pizazz Points",
      img: "/assets/services_icon/minigames_icon/mage_training_arena.png",
      options: [
        {
          id: "mta-wand",
          name: "Master Wand",
          price: 13.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/master_wand.png",
          detail: "Master Wand unlock required for Kodai Wand upgrade"
        },
        {
          id: "mta-boots",
          name: "Infinity Boots",
          price: 8.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/infinity_boots.png",
          detail: "Infinity Boots for +5 Magic Attack & Defense"
        },
        {
          id: "mta-robes",
          name: "Full Infinity Robe Set",
          price: 28.00,
          unit: "per set",
          img: "/assets/services_icon/options_icon/infinity_robes.png",
          detail: "Full Infinity Robe set (Hat, Top, Bottoms, Boots, Gloves)"
        }
      ]
    },
    "svc-gf": {
      id: "svc-gf",
      name: "Giants' Foundry",
      tag: "MINIGAMES",
      desc: "Double cannonball mould, Colossus blade & Smithing",
      img: "/assets/services_icon/minigames_icon/giants_foundry.png",
      options: [
        {
          id: "gf-mould",
          name: "Double Cannonball Mould",
          price: 11.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/double_cannonball_mould.png",
          detail: "Allows casting 8 cannonballs at a time instead of 4"
        },
        {
          id: "gf-blade",
          name: "Colossus Blade",
          price: 10.00,
          unit: "per item",
          img: "/assets/services_icon/options_icon/colossus_blade.png",
          detail: "Colossus Blade sword reward from Giants' Foundry"
        }
      ]
    },
    "svc-tt": {
      id: "svc-tt",
      name: "Forestry",
      tag: "MINIGAMES",
      desc: "Woodcutting events, Forestry kits & rewards",
      img: "/assets/services_icon/cat_icon/forestry.png",
      options: [
        {
          id: "tt-lumberjack",
          name: "Lumberjack Outfit",
          price: 7.00,
          unit: "per set",
          img: "/assets/services_icon/options_icon/lumberjack_outfit.png",
          detail: "Full Lumberjack outfit from the Forestry events (+2.5% Woodcutting XP)"
        },
        {
          id: "tt-log-basket",
          name: "Log Basket",
          price: 8.00,
          unit: "per item",
          img: "/assets/services_icon/cat_icon/forestry.png",
          detail: "Log Basket unlocked from Forestry shop — carries extra logs"
        },
        {
          id: "tt-fox-whistle",
          name: "Fox Whistle",
          price: 5.00,
          unit: "per item",
          img: "/assets/services_icon/cat_icon/forestry.png",
          detail: "Fox Whistle to call your Forestry fox companion"
        },
        {
          id: "tt-anima-bark",
          name: "Anima-infused Bark (1000)",
          price: 12.00,
          unit: "per item",
          img: "/assets/services_icon/cat_icon/forestry.png",
          detail: "1,000 Anima-infused bark from Forestry events for shop rewards"
        },
        {
          id: "tt-clothes-pouch",
          name: "Clothes Pouch",
          price: 6.00,
          unit: "per item",
          img: "/assets/services_icon/cat_icon/forestry.png",
          detail: "Clothes Pouch to store your Forestry outfit while woodcutting"
        }
      ]
    },
    "svc-gr": {
      id: "svc-gr",
      name: "Gnome Restaurant",
      tag: "MINIGAMES",
      desc: "Task deliveries, Gnome scarf & mint cake farming",
      img: "/assets/services_icon/minigames_icon/gnome_restaurant.png",
      options: [
        {
          id: "gr-hard-task",
          name: "Hard Task Delivery",
          price: 1.00,
          unit: "per task",
          img: "/assets/services_icon/minigames_icon/gnome_restaurant.png",
          detail: "One hard task delivery for Gnome Restaurant ($1 per hard task)"
        },
        {
          id: "gr-normal-task",
          name: "Normal Task Delivery",
          price: 0.50,
          unit: "per task",
          img: "/assets/services_icon/minigames_icon/gnome_restaurant.png",
          detail: "One normal task delivery for Gnome Restaurant ($0.50 per normal delivery)"
        },
        {
          id: "gr-scarf-cake",
          name: "Gnome Scarf & Mint Cake Farm",
          price: 8.00,
          unit: "per package",
          img: "/assets/services_icon/minigames_icon/gnome_restaurant.png",
          detail: "Gnome scarf & mint cake farming for rewards"
        }
      ]
    },
    "svc-lms": {
      id: "svc-lms",
      name: "LMS (Last Man Standing)",
      tag: "MINIGAMES",
      desc: "LMS points, halo & imbue scrolls",
      img: "/assets/services_icon/minigames_icon/last_man_standing.png",
      options: [
        {
          id: "lms-points",
          name: "LMS Points",
          price: 0.09,
          unit: "per point",
          img: "/assets/services_icon/minigames_icon/last_man_standing.png",
          detail: "LMS points farmed for rewards ($0.09 per point)"
        },
        {
          id: "lms-win",
          name: "1 Win of LMS",
          price: 1.00,
          unit: "per win",
          img: "/assets/services_icon/minigames_icon/last_man_standing.png",
          detail: "One LMS win completion ($1 per win)"
        }
      ]
    },
    "svc-sm": {
      id: "svc-sm",
      name: "Shades of Mort'ton",
      tag: "MINIGAMES",
      desc: "Urium shade keys & Sacred Oil burning",
      img: "/assets/services_icon/minigames_icon/shades_of_mortton.png",
      options: [
        {
          id: "sm-urium-100",
          name: "100 Urium Shade Keys",
          price: 45.00,
          unit: "per 100 keys",
          img: "/assets/services_icon/minigames_icon/shades_of_mortton.png",
          detail: "100 Urium shade keys for gold chest rewards ($45)"
        },
        {
          id: "sm-urium-10",
          name: "10 Urium Shade Keys",
          price: 5.00,
          unit: "per 10 keys",
          img: "/assets/services_icon/minigames_icon/shades_of_mortton.png",
          detail: "10 Urium shade keys ($5)"
        },
        {
          id: "sm-oil",
          name: "Sacred Oil Burning",
          price: 4.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/shades_of_mortton.png",
          detail: "Sacred oil burning service for Shades of Mort'ton"
        }
      ]
    },
    "svc-mm": {
      id: "svc-mm",
      name: "Mastering Mixology",
      tag: "MINIGAMES",
      desc: "Potion storage, reagent pouches & Herblore rewards",
      img: "/assets/services_icon/minigames_icon/mastering_mixology.png",
      options: [
        {
          id: "mm-apprentice",
          name: "Apprentice Potion Pack",
          price: 6.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/mastering_mixology.png",
          detail: "Apprentice potion pack (Requires Herblore 60)"
        },
        {
          id: "mm-adept",
          name: "Adept Potion Pack",
          price: 8.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/mastering_mixology.png",
          detail: "Adept potion pack (Requires Herblore 70)"
        },
        {
          id: "mm-expert",
          name: "Expert Potion Pack",
          price: 10.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/mastering_mixology.png",
          detail: "Expert potion pack (Requires Herblore 85)"
        },
        {
          id: "mm-goggles",
          name: "Prescription Goggles",
          price: 25.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/mastering_mixology.png",
          detail: "Prescription Goggles — 10% chance to save a secondary ingredient"
        },
        {
          id: "mm-reagent-pouch",
          name: "Reagent Pouch",
          price: 30.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/mastering_mixology.png",
          detail: "Reagent Pouch for storing potion reagents"
        },
        {
          id: "mm-storage",
          name: "Potion Storage",
          price: 25.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/mastering_mixology.png",
          detail: "Potion Storage unlocks in your player-owned house"
        },
        {
          id: "mm-labcoat",
          name: "Alchemist Labcoat",
          price: 15.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/mastering_mixology.png",
          detail: "Alchemist Labcoat — part of the alchemist's outfit (cosmetic)"
        },
        {
          id: "mm-pants",
          name: "Alchemist Pants",
          price: 15.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/mastering_mixology.png",
          detail: "Alchemist Pants — part of the alchemist's outfit (cosmetic)"
        },
        {
          id: "mm-gloves",
          name: "Alchemist Gloves",
          price: 15.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/mastering_mixology.png",
          detail: "Alchemist Gloves — part of the alchemist's outfit (cosmetic)"
        },
        {
          id: "mm-barrel",
          name: "Chugging Barrel",
          price: 60.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/mastering_mixology.png",
          detail: "Chugging Barrel — automatically drinks potions for you"
        },
        {
          id: "mm-amulet",
          name: "Alchemist's Amulet",
          price: 20.00,
          unit: "per item",
          img: "/assets/services_icon/minigames_icon/mastering_mixology.png",
          detail: "Alchemist's Amulet — grants a chance to save a secondary ingredient"
        }
      ]
    },
    "svc-dia-ard": {
      id: "svc-dia-ard",
      name: "Ardougne Achievement Diary",
      tag: "ACHIEVEMENT DIARIES",
      desc: "Ardougne Cloak 1-4 easy to elite completion",
      img: "/assets/services_icon/diaries_icon/ardougne_diary.png",
      options: [
        { id: "dia-ard-easy", name: "Ardougne Easy", price: 1.30, unit: "per KC", img: "/assets/services_icon/diaries_icon/ardougne_diary.png", detail: "Ardougne Achievement Diary — Easy tier" },
        { id: "dia-ard-medium", name: "Ardougne Medium", price: 2.80, unit: "per KC", img: "/assets/services_icon/diaries_icon/ardougne_diary.png", detail: "Ardougne Achievement Diary — Medium tier" },
        { id: "dia-ard-hard", name: "Ardougne Hard", price: 4.70, unit: "per KC", img: "/assets/services_icon/diaries_icon/ardougne_diary.png", detail: "Ardougne Achievement Diary — Hard tier" },
        { id: "dia-ard-elite", name: "Ardougne Elite", price: 8.50, unit: "per KC", img: "/assets/services_icon/diaries_icon/ardougne_diary.png", detail: "Ardougne Achievement Diary — Elite tier" }
      ]
    },
    "svc-dia-lum": {
      id: "svc-dia-lum",
      name: "Lumbridge & Draynor Diary",
      tag: "ACHIEVEMENT DIARIES",
      desc: "Explorer's ring 1-4 & alchemy perks",
      img: "/assets/services_icon/diaries_icon/lumbridge_diary.png",
      options: [
        { id: "dia-lum-easy", name: "Lumbridge & Draynor Easy", price: 1.30, unit: "per KC", img: "/assets/services_icon/diaries_icon/lumbridge_diary.png", detail: "Lumbridge & Draynor Diary — Easy tier" },
        { id: "dia-lum-medium", name: "Lumbridge & Draynor Medium", price: 2.80, unit: "per KC", img: "/assets/services_icon/diaries_icon/lumbridge_diary.png", detail: "Lumbridge & Draynor Diary — Medium tier" },
        { id: "dia-lum-hard", name: "Lumbridge & Draynor Hard", price: 4.70, unit: "per KC", img: "/assets/services_icon/diaries_icon/lumbridge_diary.png", detail: "Lumbridge & Draynor Diary — Hard tier" },
        { id: "dia-lum-elite", name: "Lumbridge & Draynor Elite", price: 8.50, unit: "per KC", img: "/assets/services_icon/diaries_icon/lumbridge_diary.png", detail: "Lumbridge & Draynor Diary — Elite tier" }
      ]
    },
    "svc-dia-var": {
      id: "svc-dia-var",
      name: "Varrock Diary",
      tag: "ACHIEVEMENT DIARIES",
      desc: "Varrock Armour 1-4 & battlestaff perks",
      img: "/assets/services_icon/diaries_icon/varrock_diary.png",
      options: [
        { id: "dia-var-easy", name: "Varrock Easy", price: 1.40, unit: "per KC", img: "/assets/services_icon/diaries_icon/varrock_diary.png", detail: "Varrock Diary — Easy tier" },
        { id: "dia-var-medium", name: "Varrock Medium", price: 3.00, unit: "per KC", img: "/assets/services_icon/diaries_icon/varrock_diary.png", detail: "Varrock Diary — Medium tier" },
        { id: "dia-var-hard", name: "Varrock Hard", price: 5.00, unit: "per KC", img: "/assets/services_icon/diaries_icon/varrock_diary.png", detail: "Varrock Diary — Hard tier" },
        { id: "dia-var-elite", name: "Varrock Elite", price: 9.00, unit: "per KC", img: "/assets/services_icon/diaries_icon/varrock_diary.png", detail: "Varrock Diary — Elite tier" }
      ]
    },
    "svc-dia-mor": {
      id: "svc-dia-mor",
      name: "Morytania Diary",
      tag: "ACHIEVEMENT DIARIES",
      desc: "Morytania Legs 1-4 & Barrows rune boost",
      img: "/assets/services_icon/diaries_icon/morytania_diary.png",
      options: [
        { id: "dia-mor-easy", name: "Morytania Easy", price: 1.40, unit: "per KC", img: "/assets/services_icon/diaries_icon/morytania_diary.png", detail: "Morytania Diary — Easy tier" },
        { id: "dia-mor-medium", name: "Morytania Medium", price: 3.00, unit: "per KC", img: "/assets/services_icon/diaries_icon/morytania_diary.png", detail: "Morytania Diary — Medium tier" },
        { id: "dia-mor-hard", name: "Morytania Hard", price: 5.00, unit: "per KC", img: "/assets/services_icon/diaries_icon/morytania_diary.png", detail: "Morytania Diary — Hard tier" },
        { id: "dia-mor-elite", name: "Morytania Elite", price: 9.00, unit: "per KC", img: "/assets/services_icon/diaries_icon/morytania_diary.png", detail: "Morytania Diary — Elite tier" }
      ]
    },
    "svc-dia-west": {
      id: "svc-dia-west",
      name: "Western Provinces Diary",
      tag: "ACHIEVEMENT DIARIES",
      desc: "Western Banner 1-4 & Elite Void unlock",
      img: "/assets/services_icon/diaries_icon/western_diary.png",
      options: [
        { id: "dia-west-easy", name: "Western Provinces Easy", price: 1.90, unit: "per KC", img: "/assets/services_icon/diaries_icon/western_diary.png", detail: "Western Provinces Diary — Easy tier" },
        { id: "dia-west-medium", name: "Western Provinces Medium", price: 3.75, unit: "per KC", img: "/assets/services_icon/diaries_icon/western_diary.png", detail: "Western Provinces Diary — Medium tier" },
        { id: "dia-west-hard", name: "Western Provinces Hard", price: 5.50, unit: "per KC", img: "/assets/services_icon/diaries_icon/western_diary.png", detail: "Western Provinces Diary — Hard tier" },
        { id: "dia-west-elite", name: "Western Provinces Elite", price: 17.00, unit: "per KC", img: "/assets/services_icon/diaries_icon/western_diary.png", detail: "Western Provinces Diary — Elite tier" }
      ]
    },
    "svc-dia-kan": {
      id: "svc-dia-kan",
      name: "Kandarin Diary",
      tag: "ACHIEVEMENT DIARIES",
      desc: "Kandarin Headgear 1-4 & bolt proc boost",
      img: "/assets/services_icon/diaries_icon/kandarin_diary.png",
      options: [
        { id: "dia-kan-easy", name: "Kandarin Easy", price: 1.40, unit: "per KC", img: "/assets/services_icon/diaries_icon/kandarin_diary.png", detail: "Kandarin Diary — Easy tier" },
        { id: "dia-kan-medium", name: "Kandarin Medium", price: 3.00, unit: "per KC", img: "/assets/services_icon/diaries_icon/kandarin_diary.png", detail: "Kandarin Diary — Medium tier" },
        { id: "dia-kan-hard", name: "Kandarin Hard", price: 5.00, unit: "per KC", img: "/assets/services_icon/diaries_icon/kandarin_diary.png", detail: "Kandarin Diary — Hard tier" },
        { id: "dia-kan-elite", name: "Kandarin Elite", price: 9.00, unit: "per KC", img: "/assets/services_icon/diaries_icon/kandarin_diary.png", detail: "Kandarin Diary — Elite tier" }
      ]
    },
    "svc-dia-des": {
      id: "svc-dia-des",
      name: "Desert Diary",
      tag: "ACHIEVEMENT DIARIES",
      desc: "Desert Amulet 1-4 & Nardah statue teleport",
      img: "/assets/services_icon/diaries_icon/desert_diary.png",
      options: [
        { id: "dia-des-easy", name: "Desert Easy", price: 1.50, unit: "per KC", img: "/assets/services_icon/diaries_icon/desert_diary.png", detail: "Desert Diary — Easy tier" },
        { id: "dia-des-medium", name: "Desert Medium", price: 3.25, unit: "per KC", img: "/assets/services_icon/diaries_icon/desert_diary.png", detail: "Desert Diary — Medium tier" },
        { id: "dia-des-hard", name: "Desert Hard", price: 5.40, unit: "per KC", img: "/assets/services_icon/diaries_icon/desert_diary.png", detail: "Desert Diary — Hard tier" },
        { id: "dia-des-elite", name: "Desert Elite", price: 9.75, unit: "per KC", img: "/assets/services_icon/diaries_icon/desert_diary.png", detail: "Desert Diary — Elite tier" }
      ]
    },
    "svc-dia-fal": {
      id: "svc-dia-fal",
      name: "Falador Diary",
      tag: "ACHIEVEMENT DIARIES",
      desc: "Falador Shield 1-4 & prayer restore perk",
      img: "/assets/services_icon/diaries_icon/falador_diary.png",
      options: [
        { id: "dia-fal-easy", name: "Falador Easy", price: 1.30, unit: "per KC", img: "/assets/services_icon/diaries_icon/falador_diary.png", detail: "Falador Diary — Easy tier" },
        { id: "dia-fal-medium", name: "Falador Medium", price: 2.80, unit: "per KC", img: "/assets/services_icon/diaries_icon/falador_diary.png", detail: "Falador Diary — Medium tier" },
        { id: "dia-fal-hard", name: "Falador Hard", price: 4.70, unit: "per KC", img: "/assets/services_icon/diaries_icon/falador_diary.png", detail: "Falador Diary — Hard tier" },
        { id: "dia-fal-elite", name: "Falador Elite", price: 8.50, unit: "per KC", img: "/assets/services_icon/diaries_icon/falador_diary.png", detail: "Falador Diary — Elite tier" }
      ]
    },
    "svc-dia-frem": {
      id: "svc-dia-frem",
      name: "Fremennik Diary",
      tag: "ACHIEVEMENT DIARIES",
      desc: "Fremennik Sea Boots 1-4 & DKs note drops",
      img: "/assets/services_icon/diaries_icon/fremennik_diary.png",
      options: [
        { id: "dia-frem-easy", name: "Fremennik Easy", price: 1.40, unit: "per KC", img: "/assets/services_icon/diaries_icon/fremennik_diary.png", detail: "Fremennik Diary — Easy tier" },
        { id: "dia-frem-medium", name: "Fremennik Medium", price: 3.00, unit: "per KC", img: "/assets/services_icon/diaries_icon/fremennik_diary.png", detail: "Fremennik Diary — Medium tier" },
        { id: "dia-frem-hard", name: "Fremennik Hard", price: 5.00, unit: "per KC", img: "/assets/services_icon/diaries_icon/fremennik_diary.png", detail: "Fremennik Diary — Hard tier" },
        { id: "dia-frem-elite", name: "Fremennik Elite", price: 9.00, unit: "per KC", img: "/assets/services_icon/diaries_icon/fremennik_diary.png", detail: "Fremennik Diary — Elite tier" }
      ]
    },
    "svc-dia-kou": {
      id: "svc-dia-kou",
      name: "Kourend & Kebos Diary",
      tag: "ACHIEVEMENT DIARIES",
      desc: "Rada's Blessing 1-4 & Ash sanctifier perk",
      img: "/assets/services_icon/diaries_icon/kourend_diary.png",
      options: [
        { id: "dia-kou-easy", name: "Kourend & Kebos Easy", price: 1.50, unit: "per KC", img: "/assets/services_icon/diaries_icon/kourend_diary.png", detail: "Kourend & Kebos Diary — Easy tier" },
        { id: "dia-kou-medium", name: "Kourend & Kebos Medium", price: 3.25, unit: "per KC", img: "/assets/services_icon/diaries_icon/kourend_diary.png", detail: "Kourend & Kebos Diary — Medium tier" },
        { id: "dia-kou-hard", name: "Kourend & Kebos Hard", price: 5.40, unit: "per KC", img: "/assets/services_icon/diaries_icon/kourend_diary.png", detail: "Kourend & Kebos Diary — Hard tier" },
        { id: "dia-kou-elite", name: "Kourend & Kebos Elite", price: 9.75, unit: "per KC", img: "/assets/services_icon/diaries_icon/kourend_diary.png", detail: "Kourend & Kebos Diary — Elite tier" }
      ]
    },
    "svc-dia-wild": {
      id: "svc-dia-wild",
      name: "Wilderness Diary",
      tag: "ACHIEVEMENT DIARIES",
      desc: "Wilderness Sword 1-4 & instant teleports",
      img: "/assets/services_icon/diaries_icon/wilderness_diary.png",
      options: [
        { id: "dia-wild-easy", name: "Wilderness Easy", price: 1.60, unit: "per KC", img: "/assets/services_icon/diaries_icon/wilderness_diary.png", detail: "Wilderness Diary — Easy tier" },
        { id: "dia-wild-medium", name: "Wilderness Medium", price: 3.45, unit: "per KC", img: "/assets/services_icon/diaries_icon/wilderness_diary.png", detail: "Wilderness Diary — Medium tier" },
        { id: "dia-wild-hard", name: "Wilderness Hard", price: 5.75, unit: "per KC", img: "/assets/services_icon/diaries_icon/wilderness_diary.png", detail: "Wilderness Diary — Hard tier" },
        { id: "dia-wild-elite", name: "Wilderness Elite", price: 10.40, unit: "per KC", img: "/assets/services_icon/diaries_icon/wilderness_diary.png", detail: "Wilderness Diary — Elite tier" }
      ]
    },
    "svc-bnd-max": {
      id: "svc-bnd-max",
      name: "Max Melee From Scratch",
      tag: "BUNDLES",
      desc: "Full max melee account built from scratch",
      img: "/assets/services_icon/bundles_icon/max_melee.png",
      options: [
        {
          id: "bnd-max-server",
          name: "Max Melee From Scratch — With Server Membership & Gold",
          price: 99.00,
          unit: "per account",
          img: "/assets/services_icon/bundles_icon/max_melee.png",
          detail: "Full max melee from scratch with membership and gold supplied by us ($99)"
        },
        {
          id: "bnd-max-yours",
          name: "Max Melee From Scratch — With Your Gold & Membership",
          price: 52.00,
          unit: "per account",
          img: "/assets/services_icon/bundles_icon/max_melee.png",
          detail: "Full max melee from scratch using your own gold and membership ($52)"
        }
      ]
    },
    "svc-bnd-qc": {
      id: "svc-bnd-qc",
      name: "Quest Cape",
      tag: "BUNDLES",
      desc: "Full Quest Cape unlock",
      img: "/assets/services_icon/bundles_icon/quest_cape.png",
      options: [
        {
          id: "bnd-qc-server",
          name: "Quest Cape — With Server Gold & Membership",
          price: 252.00,
          unit: "per account",
          img: "/assets/services_icon/bundles_icon/quest_cape.png",
          detail: "Full Quest Cape done with server gold and membership ($252). Quest leveling requirements must be completed by the customer."
        },
        {
          id: "bnd-qc-yours",
          name: "Quest Cape — With Your Gold & Membership",
          price: 199.00,
          unit: "per account",
          img: "/assets/services_icon/bundles_icon/quest_cape.png",
          detail: "Full Quest Cape done with your gold and membership ($199). Quest leveling requirements must be completed by the customer."
        }
      ]
    },
    "svc-bnd-mg": {
      id: "svc-bnd-mg",
      name: "Mithril Gloves",
      tag: "BUNDLES",
      desc: "Mithril Gloves for 1 Defence",
      img: "/assets/services_icon/bundles_icon/mithril_gloves.png",
      options: [
        {
          id: "bnd-mg-server",
          name: "Mithril Gloves (1 Def) — With Our Gold & Membership",
          price: 22.50,
          unit: "per account",
          img: "/assets/services_icon/bundles_icon/mithril_gloves.png",
          detail: "Mithril Gloves unlock for 1 Defence with our gold and membership ($22.50)"
        },
        {
          id: "bnd-mg-yours",
          name: "Mithril Gloves (1 Def) — With Your Gold & Membership",
          price: 14.99,
          unit: "per account",
          img: "/assets/services_icon/bundles_icon/mithril_gloves.png",
          detail: "Mithril Gloves unlock for 1 Defence with your gold and membership ($14.99)"
        }
      ]
    },
    "svc-bnd-sote": {
      id: "svc-bnd-sote",
      name: "Song of The Elves",
      tag: "BUNDLES",
      desc: "Prifddinas unlock — Plague City to Song of the Elves",
      img: "/assets/services_icon/bundles_icon/song_of_the_elves.png",
      options: [
        {
          id: "bnd-sote-server",
          name: "Song of The Elves — Server Membership",
          price: 40.00,
          unit: "per account",
          img: "/assets/services_icon/bundles_icon/song_of_the_elves.png",
          detail: "From Plague City quest line to Song of the Elves done with our membership ($40)"
        },
        {
          id: "bnd-sote-yours",
          name: "Song of The Elves — Your Gold & Membership",
          price: 32.00,
          unit: "per account",
          img: "/assets/services_icon/bundles_icon/song_of_the_elves.png",
          detail: "From Plague City quest line to Song of the Elves done with your gold and membership ($32)"
        }
      ]
    },
    "svc-bnd-1": {
      id: "svc-bnd-1",
      name: "Ironman Starter Bundle",
      tag: "BUNDLES",
      desc: "Graceful, Barrows Gloves & Fire Cape pack",
      img: "/assets/services_icon/bundles_icon/ironman_starter.png",
      options: [
        {
          id: "bnd-1-server",
          name: "Ironman Starter Bundle — Server Membership",
          price: 40.00,
          unit: "per account",
          img: "/assets/services_icon/bundles_icon/ironman_starter.png",
          detail: "Graceful Gloves, Barrows Gloves & Fire Cape done for a new account with server membership ($40). Gear, potions & skilling must be done by the customer."
        },
        {
          id: "bnd-1-yours",
          name: "Ironman Starter Bundle — Your Membership",
          price: 32.00,
          unit: "per account",
          img: "/assets/services_icon/bundles_icon/ironman_starter.png",
          detail: "Graceful Gloves, Barrows Gloves & Fire Cape done with customer membership, rest same as option 1 ($32)"
        },
        {
          id: "bnd-1-full",
          name: "Ironman Starter Bundle — Full Service",
          price: 99.00,
          unit: "per account",
          img: "/assets/services_icon/bundles_icon/ironman_starter.png",
          detail: "Everything included — skilling, leveling, potions, supplies, requirements, Fire Cape, Graceful & Barrows Gloves all done by us ($99)"
        }
      ]
    },
    "svc-bnd-4": {
      id: "svc-bnd-4",
      name: "Mid-Game Bossing Pack",
      tag: "BUNDLES",
      desc: "Fire Cape, Fighter Torso, Defender & RFD Gloves",
      img: "/assets/services_icon/bundles_icon/mid_game_bossing.png",
      options: [
        {
          id: "bnd-4-server",
          name: "Mid-Game Bossing Pack — Server Membership",
          price: 31.00,
          unit: "per account",
          img: "/assets/services_icon/bundles_icon/mid_game_bossing.png",
          detail: "Fire Cape, Fighter Torso, Defender & RFD Gloves done with our membership ($31)"
        },
        {
          id: "bnd-4-yours",
          name: "Mid-Game Bossing Pack — Your Membership & Gold",
          price: 20.00,
          unit: "per account",
          img: "/assets/services_icon/bundles_icon/mid_game_bossing.png",
          detail: "Fire Cape, Fighter Torso, Defender & RFD Gloves done with your gold and membership ($20)"
        }
      ]
    },
    "svc-bnd-bg": {
      id: "svc-bnd-bg",
      name: "Barrows Gloves",
      tag: "BUNDLES",
      desc: "Full Recipe for Disaster — Barrows Gloves unlock",
      img: "/assets/services_icon/bundles_icon/barrows_gloves.png",
      options: [
        {
          id: "bnd-bg-server",
          name: "Barrows Gloves — With Server Membership",
          price: 45.00,
          unit: "per account",
          img: "/assets/services_icon/bundles_icon/barrows_gloves.png",
          detail: "Full RFD chain — Barrows Gloves unlocked with server membership ($45)"
        },
        {
          id: "bnd-bg-yours",
          name: "Barrows Gloves — With Your Membership",
          price: 34.00,
          unit: "per account",
          img: "/assets/services_icon/bundles_icon/barrows_gloves.png",
          detail: "Full RFD chain — Barrows Gloves unlocked with your membership ($34)"
        }
      ]
    },
    "svc-dia-kar": {
      id: "svc-dia-kar",
      name: "Karamja Diary",
      tag: "ACHIEVEMENT DIARIES",
      desc: "Karamja Gloves 1-4 & Duradel teleports",
      img: "/assets/services_icon/diaries_icon/karamja_diary.png",
      options: [
        { id: "dia-kar-easy", name: "Karamja Easy", price: 1.30, unit: "per KC", img: "/assets/services_icon/diaries_icon/karamja_diary.png", detail: "Karamja Diary — Easy tier" },
        { id: "dia-kar-medium", name: "Karamja Medium", price: 2.80, unit: "per KC", img: "/assets/services_icon/diaries_icon/karamja_diary.png", detail: "Karamja Diary — Medium tier" },
        { id: "dia-kar-hard", name: "Karamja Hard", price: 4.70, unit: "per KC", img: "/assets/services_icon/diaries_icon/karamja_diary.png", detail: "Karamja Diary — Hard tier" },
        { id: "dia-kar-elite", name: "Karamja Elite", price: 8.50, unit: "per KC", img: "/assets/services_icon/diaries_icon/karamja_diary.png", detail: "Karamja Diary — Elite tier" }
      ]
    },
    "svc-wildy-bosses": {
      id: "svc-wildy-bosses",
      name: "Wilderness Bosses",
      tag: "WILDERNESS BOSSES",
      desc: "Prices below are per kill. Upcharges may apply based on supplies. You keep all loot.",
      img: "https://oldschool.runescape.wiki/images/Voidwaker_detail.png",
      options: [
        {
          id: "wb-artio",
          name: "Artio",
          price: 0.12,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Artio.png",
          detail: "Single-boss variant of Callisto. Drops the Claws of Callisto."
        },
        {
          id: "wb-callisto",
          name: "Callisto",
          price: 0.25,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Callisto.png",
          detail: "Bear boss deep in the Wilderness. Drops Claws of Callisto & Tyrannical ring."
        },
        {
          id: "wb-spindel",
          name: "Spindel",
          price: 0.15,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Spindel.png",
          detail: "Single-boss variant of Venenatis. Drops the Webweaver bow."
        },
        {
          id: "wb-venenatis",
          name: "Venenatis",
          price: 0.35,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Venenatis.png",
          detail: "Spider boss in the Wilderness. Drops the Craw's bow & Vecna's skull."
        },
        {
          id: "wb-vetion",
          name: "Vet'ion",
          price: 0.29,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Vet%27ion.png",
          detail: "Skeleton boss in the Wilderness. Drops the Voidwaker hilt & Ring of the gods."
        },
        {
          id: "wb-calvarion",
          name: "Calvar'ion",
          price: 0.10,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Calvar%27ion.png",
          detail: "Single-boss variant of Vet'ion. Drops the Voidwaker blade & dragon pickaxe."
        },
        {
          id: "wb-chaos-ele",
          name: "Chaos Elemental",
          price: 0.10,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Chaos_Elemental.png",
          detail: "Elemental boss in level 50 Wilderness. Drops the Odium & Malediction wards."
        },
        {
          id: "wb-scorpia",
          name: "Scorpia",
          price: 0.10,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Scorpia.png",
          detail: "Scorpion boss in level 53 Wilderness. Drops the Odium & Malediction shards."
        }
      ]
    },
    "svc-cox": {
      id: "svc-cox",
      name: "Chambers of Xeric (CoX)",
      tag: "CHAMBERS OF XERIC",
      desc: "Complete CoX raid completions, normal or Challenge Mode. You keep all loot.",
      img: "https://oldschool.runescape.wiki/images/Chambers_of_Xeric_logo.png",
      options: [
        {
          id: "cox-t1",
          name: "Max Gear & Max Stats Account",
          price: 1.50,
          unit: "per Raid",
          img: "https://oldschool.runescape.wiki/images/Olmlet_detail.png",
          detail: "Perfect gear and maxed stats — fastest and most efficient CoX runs."
        },
        {
          id: "cox-t2",
          name: "Mid-Level Gear & Average Account",
          price: 3.00,
          unit: "per Raid",
          img: "https://oldschool.runescape.wiki/images/Olmlet_detail.png",
          detail: "Solid mid-tier gear with average stats. Great balance of price and speed."
        },
        {
          id: "cox-t3",
          name: "Low-Level Gear / High Requirements",
          price: 4.00,
          unit: "per Raid",
          img: "https://oldschool.runescape.wiki/images/Olmlet_detail.png",
          detail: "Low-level or untradeable-heavy accounts that require careful scouting."
        },
        {
          id: "cox-t4",
          name: "Starter Gear / Ironmen / Leech",
          price: 5.00,
          unit: "per Raid",
          img: "https://oldschool.runescape.wiki/images/Olmlet_detail.png",
          detail: "Fresh accounts, Ironmen or pure leech runs where the booster does everything."
        }
      ]
    },
    "svc-tob": {
      id: "svc-tob",
      name: "Theatre of Blood (ToB)",
      tag: "THEATRE OF BLOOD",
      desc: "Complete ToB raid completions, normal or Hard Mode. You keep all loot.",
      img: "https://oldschool.runescape.wiki/images/Theatre_of_Blood_logo.png",
      options: [
        {
          id: "tob-t1",
          name: "Max Gear & Max Stats Account",
          price: 1.50,
          unit: "per Raid",
          img: "https://oldschool.runescape.wiki/images/Avernic_defender_detail.png",
          detail: "Perfect gear and maxed stats — fastest and most efficient ToB runs."
        },
        {
          id: "tob-t2",
          name: "Mid-Level Gear & Average Account",
          price: 3.00,
          unit: "per Raid",
          img: "https://oldschool.runescape.wiki/images/Avernic_defender_detail.png",
          detail: "Solid mid-tier gear with average stats. Great balance of price and speed."
        },
        {
          id: "tob-t3",
          name: "Low-Level Gear / High Requirements",
          price: 4.00,
          unit: "per Raid",
          img: "https://oldschool.runescape.wiki/images/Avernic_defender_detail.png",
          detail: "Low-level or untradeable-heavy accounts that require careful rotations."
        },
        {
          id: "tob-t4",
          name: "Starter Gear / Ironmen / Leech",
          price: 5.00,
          unit: "per Raid",
          img: "https://oldschool.runescape.wiki/images/Avernic_defender_detail.png",
          detail: "Fresh accounts, Ironmen or pure leech runs where the booster does everything."
        }
      ]
    },
    "svc-toa": {
      id: "svc-toa",
      name: "Tombs of Amascut (ToA)",
      tag: "TOMBS OF AMASCUT",
      desc: "Complete ToA raid completions at your chosen invocation. You keep all loot.",
      img: "https://oldschool.runescape.wiki/images/Tombs_of_Amascut.png",
      options: [
        {
          id: "toa-t1",
          name: "Max Gear & Max Stats Account",
          price: 1.50,
          unit: "per Raid",
          img: "https://oldschool.runescape.wiki/images/Elidinis%27_ward_detail.png",
          detail: "Perfect gear and maxed stats — fastest and most efficient ToA runs."
        },
        {
          id: "toa-t2",
          name: "Mid-Level Gear & Average Account",
          price: 3.00,
          unit: "per Raid",
          img: "https://oldschool.runescape.wiki/images/Elidinis%27_ward_detail.png",
          detail: "Solid mid-tier gear with average stats. Great balance of price and speed."
        },
        {
          id: "toa-t3",
          name: "Low-Level Gear / High Requirements",
          price: 4.00,
          unit: "per Raid",
          img: "https://oldschool.runescape.wiki/images/Elidinis%27_ward_detail.png",
          detail: "Low-level or untradeable-heavy accounts that require careful invocations."
        },
        {
          id: "toa-t4",
          name: "Starter Gear / Ironmen / Leech",
          price: 5.00,
          unit: "per Raid",
          img: "https://oldschool.runescape.wiki/images/Elidinis%27_ward_detail.png",
          detail: "Fresh accounts, Ironmen or pure leech runs where the booster does everything."
        }
      ]
    },
    "svc-slayer-bosses": {
      id: "svc-slayer-bosses",
      name: "Slayer Bosses",
      tag: "BOSSING / PVM",
      desc: "Prices below are per kill. Upcharges may apply based on supplies. You keep all loot.",
      img: "/assets/services_icon/bossing_icon/slayer_bosses.png",
      options: [
        {
          id: "slayer-abyssal-sire",
          name: "Abyssal Sire",
          price: 0.20,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Abyssal_Sire_%28phase_1%29.png",
          detail: "Requires 85 Slayer. Drops Abyssal bludgeon pieces & unsired."
        },
        {
          id: "slayer-alchemical-hydra",
          name: "Alchemical Hydra",
          price: 0.35,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Alchemical_Hydra_%28serpentine%29.png",
          detail: "Requires 95 Slayer. Drops Hydra leather & dragon thrownaxe."
        },
        {
          id: "slayer-araxxor",
          name: "Araxxor",
          price: 0.30,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Araxxor.png",
          detail: "Requires 92 Slayer. Drops Araxyte fang & Noxifer seeds."
        },
        {
          id: "slayer-cerberus",
          name: "Cerberus",
          price: 0.25,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Cerberus.png",
          detail: "Requires 91 Slayer. Drops Primordial, Pegasian & Eternal crystals."
        },
        {
          id: "slayer-grotesque",
          name: "Grotesque Guardians",
          price: 0.20,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Dawn.png",
          detail: "Requires 75 Slayer. Drops granite ring, hammer & gloves."
        },
        {
          id: "slayer-kraken",
          name: "Kraken",
          price: 0.15,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Kraken.png",
          detail: "Requires 87 Slayer. Drops Trident of the seas."
        },
        {
          id: "slayer-skotizo",
          name: "Skotizo",
          price: 0.12,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Skotizo.png",
          detail: "Requires 1 totem piece to fight. Drops dark claw & jar of darkness."
        },
        {
          id: "slayer-thermonuke",
          name: "Thermonuclear Smoke Devil",
          price: 0.20,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Thermonuclear_smoke_devil.png",
          detail: "Requires 93 Slayer. Drops the Smoke battlestaff & occult necklace."
        }
      ]
    },
    "svc-gwd-bosses": {
      id: "svc-gwd-bosses",
      name: "God War Bosses",
      tag: "BOSSING / PVM",
      desc: "Prices below are per kill. Upcharges may apply based on supplies. You keep all loot.",
      img: "/assets/services_icon/bossing_icon/god_war_bosses.png",
      options: [
        {
          id: "gwd-graardor",
          name: "General Graardor (Bandos)",
          price: 0.30,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/General_Graardor.png",
          detail: "Requires 70 Strength to enter. Drops Bandos armour pieces."
        },
        {
          id: "gwd-zilyana",
          name: "Commander Zilyana (Saradomin)",
          price: 0.35,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Commander_Zilyana.png",
          detail: "Requires 70 Agility to enter. Drops Saradomin armour pieces."
        },
        {
          id: "gwd-kreearra",
          name: "Kree'arra (Armadyl)",
          price: 0.40,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Kree%27arra.png",
          detail: "Requires 70 Ranged to enter. Drops Armadyl armour pieces."
        },
        {
          id: "gwd-kril",
          name: "K'ril Tsutsaroth (Zamorak)",
          price: 0.35,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/K%27ril_Tsutsaroth.png",
          detail: "Requires 70 Hitpoints to enter. Drops Zamorak armour pieces."
        },
        {
          id: "gwd-nex",
          name: "Nex",
          price: 2.00,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Nex.png",
          detail: "Requires completion of the Ancient Prison. Drops Torva, Pernix & Virtus."
        }
      ]
    },
    "svc-dt2-bosses": {
      id: "svc-dt2-bosses",
      name: "Desert Treasure 2 bosses",
      tag: "BOSSING / PVM",
      desc: "Prices below are per kill. Upcharges may apply based on supplies. You keep all loot.",
      img: "/assets/services_icon/bossing_icon/dt2_bosses.png",
      options: [
        {
          id: "dt2-duke",
          name: "Duke Sucellus",
          price: 0.30,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Duke_Sucellus.png",
          detail: "Drops Vestige of the Duke & Eye of the Duke."
        },
        {
          id: "dt2-leviathan",
          name: "Leviathan",
          price: 0.35,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Leviathan.png",
          detail: "Drops Vestige of the Leviathan & Ring of the Leviathan."
        },
        {
          id: "dt2-vardorvis",
          name: "Vardorvis",
          price: 0.30,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Vardorvis.png",
          detail: "Drops Vestige of Vardorvis & Ultor ring."
        },
        {
          id: "dt2-whisperer",
          name: "The Whisperer",
          price: 0.35,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/The_Whisperer.png",
          detail: "Drops Vestige of the Whisperer & Magus ring."
        }
      ]
    },
    "svc-yama": {
      id: "svc-yama",
      name: "Yama",
      tag: "BOSSING / PVM",
      desc: "Prices below are per kill. Upcharges may apply based on supplies. You keep all loot.",
      img: "https://oldschool.runescape.wiki/images/Yama.png",
      options: [
        {
          id: "yama-solo",
          name: "Yama Solo",
          price: 1.65,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Yama.png",
          detail: "Solo kill of the Yama boss. Full account access required."
        },
        {
          id: "yama-duo",
          name: "Yama Duo",
          price: 1.20,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Yama.png",
          detail: "Duo kill of the Yama boss. Split loot with your booster."
        }
      ]
    },
    "svc-doom-mokhaiotl": {
      id: "svc-doom-mokhaiotl",
      name: "Doom of Mokhaiotl",
      tag: "BOSSING / PVM",
      desc: "Prices below are per raid. Upcharges may apply based on supplies. You keep all loot.",
      img: "https://oldschool.runescape.wiki/images/Doom_of_Mokhaiotl.png",
      options: [
        {
          id: "doom-1-5",
          name: "1-5 Raids",
          price: 1.40,
          unit: "per Raid",
          img: "https://oldschool.runescape.wiki/images/Amoxliatl.png",
          detail: "Standard rate for 1 to 5 raid completions."
        },
        {
          id: "doom-5-plus",
          name: "5+ Raids",
          price: 1.20,
          unit: "per Raid",
          img: "https://oldschool.runescape.wiki/images/Amoxliatl.png",
          detail: "Discounted rate for orders of 5 or more raid completions."
        },
        {
          id: "doom-8-plus",
          name: "8+ Raids",
          price: 1.00,
          unit: "per Raid",
          img: "https://oldschool.runescape.wiki/images/Amoxliatl.png",
          detail: "Best value rate for bulk orders of 8 or more raid completions."
        }
      ]
    },
    "svc-inf": {
      id: "svc-inf",
      name: "Infernal Cape (Mains)",
      tag: "FIRECAPES / INFERNAL",
      desc: "Prices below are per KC. 100% hand done by top manual boosters.",
      img: "https://oldschool.runescape.wiki/images/Infernal_cape_detail.png",
      options: [
        {
          id: "inf-tbow",
          name: "Twisted Bow (Tbow)",
          price: 42.00,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Infernal_cape_detail.png",
          detail: "Infernal Cape using Twisted Bow on a main account."
        },
        {
          id: "inf-bowfa",
          name: "Bow of Faerdhinen (Bowfa)",
          price: 60.00,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Infernal_cape_detail.png",
          detail: "Infernal Cape using Bow of Faerdhinen on a main account."
        },
        {
          id: "inf-acb",
          name: "Armadyl Crossbow (ACB)",
          price: 70.00,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Infernal_cape_detail.png",
          detail: "Infernal Cape using Armadyl Crossbow on a main account."
        },
        {
          id: "inf-rcb",
          name: "Rune Crossbow (RCB)",
          price: 125.00,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Infernal_cape_detail.png",
          detail: "Infernal Cape using Rune Crossbow on a main account."
        },
        {
          id: "inf-slayer",
          name: "Slayer Task (Max Gear)",
          price: 37.00,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Infernal_cape_detail.png",
          detail: "Infernal Cape on a Slayer task using max gear for reduced difficulty."
        }
      ]
    },
    "svc-fc": {
      id: "svc-fc",
      name: "Fire Cape (Rigour & 70+ Defence)",
      tag: "FIRECAPES / INFERNAL",
      desc: "Prices below are per KC. Requires Rigour and 70+ Defence.",
      img: "https://oldschool.runescape.wiki/images/Fire_cape_detail.png",
      options: [
        {
          id: "fc-90r",
          name: "90+ Range",
          price: 2.40,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Fire_cape_detail.png",
          detail: "Fire Cape for accounts with 90+ Ranged."
        },
        {
          id: "fc-80r",
          name: "80+ Range",
          price: 2.90,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Fire_cape_detail.png",
          detail: "Fire Cape for accounts with 80+ Ranged."
        },
        {
          id: "fc-75r",
          name: "75+ Range",
          price: 3.30,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Fire_cape_detail.png",
          detail: "Fire Cape for accounts with 75+ Ranged."
        }
      ]
    },
    "svc-quiv": {
      id: "svc-quiv",
      name: "Dizana's Quiver (Fortis Colosseum)",
      tag: "FIRECAPES / INFERNAL",
      desc: "Prices below are per KC by account build. Full Colosseum completion included.",
      img: "https://oldschool.runescape.wiki/images/Dizana%27s_quiver_detail.png",
      options: [
        {
          id: "quiv-main",
          name: "Main",
          price: 28.00,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Dizana%27s_quiver_detail.png",
          detail: "Dizana's Quiver on a maxed or near-maxed main account."
        },
        {
          id: "quiv-zerker",
          name: "Zerker",
          price: 70.00,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Dizana%27s_quiver_detail.png",
          detail: "Dizana's Quiver on a berserker pure build."
        },
        {
          id: "quiv-pure",
          name: "Pure",
          price: 99.00,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Dizana%27s_quiver_detail.png",
          detail: "Dizana's Quiver on a pure build with restricted defence."
        }
      ]
    },
    "svc-pvm-bosses": {
      id: "svc-pvm-bosses",
      name: "PvM Bosses",
      tag: "BOSSING / PVM",
      desc: "Prices below are per kill. Upcharges may apply based on supplies. You keep all loot.",
      img: "https://oldschool.runescape.wiki/images/Vorkath.png",
      options: [
        {
          id: "pvm-sarachnis",
          name: "Sarachnis",
          price: 0.11,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Sarachnis.png",
          detail: "Requires 45 Slayer to enter. Drops red/black d'hide, Sarachnis cudgel & eggs."
        },
        {
          id: "pvm-shamans-blowpipe",
          name: "Shamans - w/ Blowpipe",
          price: 0.10,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Lizardman_shaman_%281%29.png",
          detail: "Lizardman shamans killed using a blowpipe. Drops the Dragon warhammer."
        },
        {
          id: "pvm-shamans-cannon",
          name: "Shamans - w/ Blowpipe/Cannon",
          price: 0.08,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Lizardman_shaman_%281%29.png",
          detail: "Lizardman shamans killed using a blowpipe and cannon for extra speed."
        },
        {
          id: "pvm-vorkath",
          name: "Vorkath",
          price: 0.14,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Vorkath.png",
          detail: "Requires Dragon Slayer II. Drops the Vorkath's head & Draconic visage."
        },
        {
          id: "pvm-zalcano",
          name: "Zalcano",
          price: 0.15,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Zalcano.png",
          detail: "Requires 70 Mining to enter the Prifddinas mines. Drops ores & clue scrolls."
        },
        {
          id: "pvm-barrows",
          name: "Barrows Brothers",
          price: 0.19,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Dharok_the_Wretched.png",
          detail: "Full Barrows run with all six brothers. Drops Barrows armour & gear."
        },
        {
          id: "pvm-dks-rex",
          name: "Dagganoth Kings - Rex Only",
          price: 0.10,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Dagannoth_Rex.png",
          detail: "Only Dagannoth Rex killed for the Berserker ring & axe."
        },
        {
          id: "pvm-dks-full",
          name: "Dagganoth Kings - Whole rotation",
          price: 0.25,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Dagannoth_Supreme.png",
          detail: "All three Dagannoth Kings on rotation. Drops all DK rings & hats."
        },
        {
          id: "pvm-gorillas",
          name: "Demonic Gorilla (On Task + Arclight)",
          price: 0.13,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Demonic_gorilla.png",
          detail: "Demonic gorillas on task with Arclight. Drops the Zenite shard."
        },
        {
          id: "pvm-mole",
          name: "Giant Mole + 10% without Diary",
          price: 0.09,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Giant_Mole.png",
          detail: "Giant Mole killed in Falador. Drops the Mole claw & skin."
        },
        {
          id: "pvm-kq",
          name: "Kalphite Queen + 10% without Diary",
          price: 0.25,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Kalphite_Queen.png",
          detail: "Kalphite Queen killed in the Kalphite Hive. Drops the KQ head."
        },
        {
          id: "pvm-zulrah",
          name: "Zulrah",
          price: 0.20,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Zulrah_%28serpentine%29.png",
          detail: "Requires Regicide. Drops the Tanzanite/Magic fang & uncut onyx."
        },
        {
          id: "pvm-muspah",
          name: "Phantom Muspah + 10% without tablet",
          price: 0.47,
          unit: "per KC",
          img: "https://oldschool.runescape.wiki/images/Phantom_Muspah_%28ranged%29.png",
          detail: "Phantom Muspah killed at the Mushroom Meadow. Drops the Ancient icon."
        }
      ]
    }
  };

  var servicesState = { cat: "All Services", search: "", scroll: 0 };

  function getServiceWithOptions(serviceId) {
    if (SERVICE_OPTIONS[serviceId]) {
      return SERVICE_OPTIONS[serviceId];
    }

    var allSvcs = PRODUCTS.services || [];
    var found = null;
    for (var i = 0; i < allSvcs.length; i++) {
      if (allSvcs[i].id === serviceId) {
        found = allSvcs[i];
        break;
      }
    }
    if (!found) return null;

    var priceVal = effPrice(found.id, found.price) || 10.00;

    return {
      id: found.id,
      name: found.name,
      tag: (found.tag || "SERVICES").toUpperCase(),
      desc: found.desc || "Professional OSRS service by verified experts",
      img: found.img,
      options: [
        {
          id: found.id + "-opt1",
          name: found.name + " Full Completion",
          price: priceVal,
          unit: "per item",
          img: found.img,
          detail: found.desc || "100% hand-done boost by experienced OSRS professionals."
        }
      ]
    };
  }

  function mbServiceCard(p) {
    var thumb = p.img
      ? '<img src="' + resolveImgUrl(p.img) + '" alt="' + p.name + '" loading="lazy">'
      : '<span style="font-size:2.6rem;line-height:1">' + (p.emoji || '🗡️') + '</span>';

    var eff = effPrice(p.id, p.price);
    var priceStr = p.priceText ? p.priceText : (eff > 0 ? (eff < 0.01 ? '$' + eff : (eff < 1 ? '$' + eff.toFixed(2) : '$' + (eff % 1 !== 0 ? eff.toFixed(2) : eff.toFixed(0)))) : 'Custom');

    var btnClass = "mb-view-btn view-service-options";
    var linkClass = "mb-service-link view-service-options";

    return '<div class="mb-service-card' + (p.hot ? " hot" : "") + '">' +
      '<div class="mb-service-icon">' + thumb + '</div>' +
      '<h3 class="mb-service-title">' + p.name + '</h3>' +
      '<div class="mb-service-cat">' + p.tag + '</div>' +
      '<p class="mb-service-desc">' + p.desc + '</p>' +
      '<div class="mb-service-footer">' +
        '<div class="mb-service-price"><span>Starting from</span><b data-edit-price="' + p.id + '">' + priceStr + '</b></div>' +
        '<button class="' + btnClass + '" data-id="' + p.id + '">View Options &rarr;</button>' +
      '</div>' +
      '<a href="#" class="' + linkClass + '" data-id="' + p.id + '">&#9654; View Pricing &amp; Options</a>' +
    '</div>';
  }

  function renderServiceDetailView(serviceId) {
    var svc = getServiceWithOptions(serviceId);
    if (!svc) return;

    var container = document.querySelector(".mb-services-container");
    if (!container) return;

    servicesState.scroll = window.pageYOffset || document.documentElement.scrollTop;

    container.classList.add("detail-active");

    var activeIdx = 0;
    var qty = 1;

    function buildHTML() {
      var optHtml = svc.options.map(function (opt, idx) {
        var optPrice = effPrice(opt.id, opt.price);
        var priceDisplay = '$' + (optPrice % 1 !== 0 ? optPrice.toFixed(2) : optPrice.toFixed(0));
        var isActive = (idx === activeIdx);
        return '<div class="svc-option-card' + (isActive ? ' active' : '') + '" data-opt-idx="' + idx + '">' +
          '<div class="svc-option-icon"><img src="' + resolveImgUrl(opt.img) + '" alt="' + opt.name + '"></div>' +
          '<div class="svc-option-content">' +
            '<div class="svc-option-name">' + opt.name + '</div>' +
            '<div class="svc-option-desc">' + opt.detail + '</div>' +
          '</div>' +
          '<div class="svc-option-price-tag">' +
            '<b data-edit-price="' + opt.id + '">' + priceDisplay + '</b>' +
            '<span>' + (opt.unit || 'per item') + '</span>' +
          '</div>' +
        '</div>';
      }).join('');

      var currOpt = svc.options[activeIdx];
      var unitPrice = effPrice(currOpt.id, currOpt.price);
      var totalPrice = (unitPrice * qty).toFixed(2);
      var priceDisplayMain = '$' + (unitPrice % 1 !== 0 ? unitPrice.toFixed(2) : unitPrice.toFixed(0));

      return '<div class="svc-detail-view">' +
        '<button class="svc-back-link" id="svc-back-btn">&larr; Back to Services</button>' +
        '<div class="svc-detail-header">' +
          '<span class="svc-detail-badge">' + svc.tag + '</span>' +
          '<div class="svc-detail-title-wrap">' +
            '<img src="' + resolveImgUrl(svc.img) + '" alt="' + svc.name + '">' +
            '<h1>' + svc.name + '</h1>' +
          '</div>' +
          '<p class="svc-detail-sub">' + svc.desc + '</p>' +
        '</div>' +
        '<div class="svc-detail-grid">' +
          '<div class="svc-options-col">' +
            '<h3 class="svc-options-section-title">Select Option</h3>' +
            '<div class="svc-options-list">' + optHtml + '</div>' +
          '</div>' +
          '<div class="svc-order-col">' +
            '<div class="svc-order-card">' +
              '<h3>Order Service</h3>' +
              '<div class="svc-order-price-main" id="svc-order-price">' + priceDisplayMain + '</div>' +
              '<div class="svc-order-unit-sub" id="svc-order-unit">' + (currOpt.unit || 'per item') + '</div>' +
              '<div class="svc-order-qty-block">' +
                '<label class="svc-order-qty-label">Quantity</label>' +
                '<div class="svc-qty-picker">' +
                  '<button class="svc-qty-btn" id="svc-qty-minus">-</button>' +
                  '<span class="svc-qty-val" id="svc-qty-val">' + qty + '</span>' +
                  '<button class="svc-qty-btn" id="svc-qty-plus">+</button>' +
                '</div>' +
              '</div>' +
              '<div class="svc-order-total-row">' +
                '<span>Total Price</span>' +
                '<b id="svc-order-total">$' + totalPrice + '</b>' +
              '</div>' +
              '<button class="svc-add-cart-btn" id="svc-add-to-cart-btn">' +
                '🛒 Add to Cart &mdash; <span id="svc-btn-total">$' + totalPrice + '</span>' +
              '</button>' +
              '<div class="svc-order-process">' +
                '<b>Order Process:</b> After checkout, a ticket is created automatically. Full payment is required upfront and processed in the official ticket by market staff. After payment, you\'ll be connected with the delivery team. Delivery times vary and are communicated via ticket.' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }

    function attachListeners() {
      var backBtn = document.getElementById("svc-back-btn");
      if (backBtn) {
        backBtn.addEventListener("click", function () {
          container.classList.remove("detail-active");
          // Restore two column container structure
          container.innerHTML = '<aside class="mb-sidebar">' +
            '<div class="mb-search-box"><input type="text" id="mb-service-search" placeholder="Search services..." /></div>' +
            '<div class="mb-sidebar-title">Service Category</div>' +
            '<div class="mb-cat-list" id="mb-cat-list"></div>' +
          '</aside>' +
          '<div class="mb-main-content">' +
            '<div class="mb-products-grid" id="product-grid"></div>' +
          '</div>';
          renderManualBoostsServicesPage();
        });
      }      var cards = container.querySelectorAll(".svc-option-card");
      cards.forEach(function (card) {
        card.addEventListener("click", function () {
          activeIdx = parseInt(card.getAttribute("data-opt-idx"), 10);
          updateDetailUI();
        });
      });

      var minusBtn = document.getElementById("svc-qty-minus");
      var plusBtn = document.getElementById("svc-qty-plus");
      if (minusBtn) {
        minusBtn.addEventListener("click", function () {
          if (qty > 1) {
            qty--;
            updateDetailUI();
          }
        });
      }
      if (plusBtn) {
        plusBtn.addEventListener("click", function () {
          qty++;
          updateDetailUI();
        });
      }

          var addBtn = document.getElementById("svc-add-to-cart-btn");
      if (addBtn) {
        addBtn.addEventListener("click", function () {
          var currOpt = svc.options[activeIdx];
          var cart = getCart();
          var optCartId = svc.id + "-" + currOpt.id;
          var itemName = svc.name + " (" + currOpt.name + ")";
          var found = null;
          for (var i = 0; i < cart.length; i++) if (cart[i].id === optCartId) found = cart[i];
          if (found) {
            found.qty += qty;
          } else {
            cart.push({
              id: optCartId,
              img: currOpt.img || svc.img || null,
              emoji: null,
              name: itemName,
              price: effPrice(currOpt.id, currOpt.price),
              qty: qty
            });
          }
          setCart(cart);
          toast("Added to cart: " + itemName);
          var drawer = document.getElementById("cart-drawer");
          var overlay = document.getElementById("overlay");
          if (drawer) drawer.classList.add("show");
          if (overlay) overlay.classList.add("show");
        });
      }
    }

    function updateDetailUI() {
      container.querySelectorAll(".svc-option-card").forEach(function (c, idx) {
        if (idx === activeIdx) c.classList.add("active");
        else c.classList.remove("active");
      });

      var currOpt = svc.options[activeIdx];
      var unitPrice = effPrice(currOpt.id, currOpt.price);
      var totalPrice = (unitPrice * qty).toFixed(2);
      var priceDisplayMain = '$' + (unitPrice % 1 !== 0 ? unitPrice.toFixed(2) : unitPrice.toFixed(0));

      var pMain = document.getElementById("svc-order-price");
      var uSub = document.getElementById("svc-order-unit");
      var qVal = document.getElementById("svc-qty-val");
      var oTot = document.getElementById("svc-order-total");
      var bTot = document.getElementById("svc-btn-total");

      if (pMain) pMain.textContent = priceDisplayMain;
      if (uSub) uSub.textContent = currOpt.unit || "per item";
      if (qVal) qVal.textContent = qty;
      if (oTot) oTot.textContent = "$" + totalPrice;
      if (bTot) bTot.textContent = "$" + totalPrice;
    }

    container.innerHTML = buildHTML();
    attachListeners();
  }

  function renderManualBoostsServicesPage() {
    var page = document.body.getAttribute("data-page");
    if (page !== "services") return;

    var catList = document.getElementById("mb-cat-list");
    var grid = document.getElementById("product-grid");
    var searchInput = document.getElementById("mb-service-search");
    if (!grid) return;

    var services = PRODUCTS.services || [];
    var categories = ["All Services", "Minigames", "Bundles", "Bossing / PvM", "Raids", "Corrupted Gauntlet", "Firecapes / Infernal", "Achievement Diaries", "Ironman & Gathering", "Sailing Offers"];
    var categoryIcons = {
      "Minigames": "/assets/services_icon/cat_icon/minigames.png",
      "Bundles": "/assets/services_icon/cat_icon/bond_detail.png",
      "Bossing / PvM": "/assets/services_icon/bossing_icon/yama.png",
      "Raids": "/assets/services_icon/cat_icon/raids.png",
      "Corrupted Gauntlet": "/assets/services_icon/cat_icon/corrupted_gauntlet.png",
      "Firecapes / Infernal": "/assets/services_icon/firecapes_icon/infernal_cape.png",
      "Achievement Diaries": "/assets/services_icon/cat_icon/achievement_diaries.png",
      "Ironman & Gathering": "/assets/services_icon/cat_icon/ironman_chat_badge.png",
      "Sailing Offers": "/assets/services_icon/sailing_icon/sailing.png"
    };

    var activeCat = servicesState.cat;
    var searchKeyword = servicesState.search;

    function updateView() {
      var catCounts = {};
      categories.forEach(function (cat) {
        if (cat === "All Services") {
          catCounts[cat] = services.length;
        } else {
          catCounts[cat] = services.filter(function (s) {
            return s.tag.toLowerCase() === cat.toLowerCase();
          }).length;
        }
      });

      if (catList) {
        catList.innerHTML = categories.map(function (cat) {
          var count = catCounts[cat] || 0;
          var isActive = cat.toLowerCase() === activeCat.toLowerCase();
          var icon = categoryIcons[cat];
          var iconHtml = icon ? '<img src="' + icon + '" alt="" class="mb-cat-icon">' : '';
          return '<button class="mb-cat-btn' + (isActive ? " active" : "") + '" data-mb-cat="' + cat + '">' +
            '<span class="mb-cat-label">' + iconHtml + '<span>' + cat + '</span></span>' +
            '<span class="badge-count">' + count + '</span>' +
          '</button>';
        }).join("");

        document.querySelectorAll("[data-mb-cat]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            activeCat = btn.getAttribute("data-mb-cat");
            servicesState.cat = activeCat;
            updateView();
          });
        });
      }

      var filtered = services.filter(function (s) {
        var matchesCat = (activeCat === "All Services") || (s.tag.toLowerCase() === activeCat.toLowerCase());
        var matchesSearch = !searchKeyword || (s.name.toLowerCase().indexOf(searchKeyword.toLowerCase()) !== -1 || s.tag.toLowerCase().indexOf(searchKeyword.toLowerCase()) !== -1);
        return matchesCat && matchesSearch;
      });

      if (filtered.length > 0) {
        grid.innerHTML = filtered.map(mbServiceCard).join("");
      } else {
        grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:#94a3b8"><p style="font-size:1.1rem">No services found matching your criteria.</p></div>';
      }
    }

    if (searchInput) {
      searchInput.value = servicesState.search;
      searchInput.addEventListener("input", function () {
        searchKeyword = searchInput.value.trim();
        servicesState.search = searchKeyword;
        updateView();
      });
    }

    updateView();
    if (servicesState.scroll > 0) {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          window.scrollTo(0, servicesState.scroll);
          servicesState.scroll = 0;
        });
      });
    }
  }

  function buildProductPage() {
    var page = document.body.getAttribute("data-page");
    if (page === "services") {
      renderManualBoostsServicesPage();
      return;
    }
    // Quests page is rendered by quests-data.js (full 197-quest grid).
    if (page === "quests") return;
    var grid = document.getElementById("product-grid");
    if (!grid) return;
    var list = PRODUCTS[page] || [];
    if (page === "accounts") {
      renderAccountsPage(grid);
      return;
    }
    grid.innerHTML = list.map(productCard).join("");
  }

  var CURRENT_LISTINGS = [];

  function renderAccountsPage(grid) {
    grid.innerHTML = '<div class="accounts-market">' +
      '<div class="accounts-empty">' +
      '<div class="ae-icon"><img src="/assets/icon/paksquad-icon.png" alt="PakSquad logo"></div>' +
      "<h3>Loading marketplace...</h3>" +
      '<p>Fetching the latest account listings.</p>' +
      "</div></div>";
    fetch("/api/listings")
      .then(function (r) { return r.json(); })
      .then(function (d) {
        CURRENT_LISTINGS = (d && d.listings) || [];
        renderAccountsMarket(grid);
      })
      .catch(function () {
        CURRENT_LISTINGS = [];
        renderAccountsMarket(grid);
        toast("Could not load listings. Server unreachable.");
      });
  }

  function renderAccountsMarket(grid) {
    var listings = CURRENT_LISTINGS;
    var me = getUser();
    var hasListings = listings.length > 0;
    var cta = '<div class="accounts-empty' + (hasListings ? " accounts-empty-top" : "") + '">' +
      '<div class="ae-icon"><img src="/assets/icon/paksquad-icon.png" alt="PakSquad logo"></div>' +
      '<h3>' + (hasListings ? "Add yours to the market" : "No accounts listed yet") + "</h3>" +
      '<p>Own a runescape account? List it in seconds — set your price and reach real buyers.</p>' +
      '<button class="btn btn-gold btn-lg" data-open-sell>+ Sell Your Account</button>' +
      "</div>";
    if (!hasListings) {
      grid.innerHTML = '<div class="accounts-market">' + cta + "</div>";
      return;
    }
    var own = listings.filter(function (l) { return me && l.sellerId === me.id; });
    var others = listings.filter(function (l) { return !me || l.sellerId !== me.id; });
    var ownHtml = own.length
      ? '<div class="accounts-divider"></div><div class="section-head"><h2>Your Listings</h2></div>' +
        '<div class="products">' + own.map(function (l) { return sellerListingCard(l, me); }).join("") + "</div>"
      : "";
    var otherHtml = others.length
      ? '<div class="accounts-divider"></div><div class="section-head"><h2>For Sale</h2></div>' +
        '<div class="products">' + others.map(function (l) { return sellerListingCard(l, me); }).join("") + "</div>"
      : "";
    grid.innerHTML = '<div class="accounts-market">' + cta + ownHtml + otherHtml + "</div>";
  }

  function getSellerListings() {
    return CURRENT_LISTINGS;
  }

  function sellerListingCard(l, me) {
    var thumb = l.images && l.images.length && l.images[0]
      ? '<img src="' + l.images[0] + '" alt="' + l.rsn + " screenshot" + '" loading="lazy">'
      : '<span class="acc-emoji">' + (l.jagex ? "🔑" : "📮") + "</span>";
    var questLine = l.questCape
      ? '<span class="acc-badge acc-badge-gold">Quest Cape</span>'
      : '<span class="acc-badge">' + (l.qp ? l.qp + " QP" : "No Quest Cape") + "</span>";
    var diaryLine = l.diaryCape
      ? '<span class="acc-badge acc-badge-gold">Diary Cape</span>'
      : (l.diaryDetail ? '<span class="acc-badge">' + esc(l.diaryDetail) + "</span>" : "");
    var visBadge = l.visible ? "" : '<span class="acc-badge acc-badge-hidden">Hidden</span>';
    var offLine = l.offence
      ? '<p class="acc-line"><b>Offence:</b> ' + esc(l.offenceDetail || "Yes (not specified)") + "</p>"
      : '<p class="acc-line"><b>Offence:</b> None</p>';
    var isOwner = me && l.sellerId === me.id;
    var ownerActions = "";
    if (isOwner) {
      ownerActions = '<div class="acc-owner-actions">' +
        '<button class="btn btn-ghost btn-sm" data-listing-toggle="' + l.id + '">' +
        (l.visible ? "Hide" : "Show") + "</button>" +
        '<button class="btn btn-ghost btn-sm acc-rm" data-listing-del="' + l.id + '">Remove</button>' +
        "</div>";
    }
    return '<div class="product seller-listing">' +
      '<div class="thumb">' + thumb + "</div>" +
      '<div class="body">' +
      '<span class="tag">' + (l.jagex ? "Jagex Account" : "Legacy Mail Account") + "</span>" +
      "<h3>" + esc(l.rsn) + "</h3>" +
      '<p class="desc">' +
      (l.combat ? "<b>Combat " + l.combat + "</b> · " : "") +
      (l.total ? "<b>Total " + l.total + "</b>" : "") +
      "</p>" +
      '<div class="acc-badges">' + questLine + diaryLine + visBadge + "</div>" +
      (l.kits ? '<p class="acc-line"><b>Kits:</b> ' + esc(l.kits) + "</p>" : "") +
      (l.untradeables ? '<p class="acc-line"><b>Untradeables:</b> ' + esc(l.untradeables) + "</p>" : "") +
      offLine +
      '<div class="acc-seller">Listed by <b>' + esc(l.sellerDiscord || l.sellerName || "PakMember") + "</b></div>" +
      '<div class="foot"><span class="price">' + money(l.price) + "</span>" +
      '<button class="btn btn-primary btn-sm add" data-id="' + l.id + '">Add to Cart</button></div>' +
      '<button class="btn btn-ghost btn-sm btn-block mt-2" data-listing-view="' + l.id + '">View Details</button>' +
      ownerActions +
      "</div></div>";
  }

  /* ---------------- Listing details modal (carousel) ---------------- */
  function openListingDetails(id) {
    var l = CURRENT_LISTINGS.find(function (x) { return x.id === id; });
    if (!l) return;
    var overlay = document.getElementById("overlay");
    if (overlay) overlay.classList.add("show");

    var modal = document.getElementById("modal-listing-details");
    if (!modal) {
      modal = document.createElement("div");
      modal.className = "modal";
      modal.id = "modal-listing-details";
      document.body.appendChild(modal);
    }

    var imgs = (l.images && l.images.length) ? l.images : [];
    var slideHtml = imgs.length
      ? '<div class="ld-carousel" data-cslide="0">' +
          '<button class="ld-nav ld-prev" data-ld-prev aria-label="Previous">&lsaquo;</button>' +
          '<div class="ld-track">' + imgs.map(function (src) {
            return '<div class="ld-slide"><img src="' + src + '" alt="' + esc(l.rsn) + ' screenshot" loading="lazy"></div>';
          }).join("") + "</div>" +
          '<button class="ld-nav ld-next" data-ld-next aria-label="Next">&rsaquo;</button>' +
          '<div class="ld-dots">' + imgs.map(function (_, i) {
            return '<span class="ld-dot' + (i === 0 ? " active" : "") + '" data-ld-dot="' + i + '"></span>';
          }).join("") + "</div>" +
        "</div>"
      : '<div class="ld-noimg">No screenshots uploaded.</div>';

    var rows = [];
    function row(k, v) { rows.push("<tr><td>" + k + "</td><td>" + v + "</td></tr>"); }
    row("Account", "<b>" + esc(l.rsn) + "</b>");
    if (l.combat) row("Combat level", l.combat);
    if (l.total) row("Total level", l.total);
    row("Account type", l.jagex ? "Jagex Account" : "Legacy Mail Account");
    row("Quest Cape", l.questCape ? "Yes" : "No" + (l.qp ? " (" + l.qp + " QP)" : ""));
    row("Diary Cape", l.diaryCape ? "Yes" : (l.diaryDetail ? esc(l.diaryDetail) : "No"));
    row("Kits", l.kits ? esc(l.kits) : "None");
    row("Untradeables", l.untradeables ? esc(l.untradeables) : "None");
    row("Offence", l.offence ? esc(l.offenceDetail || "Yes (not specified)") : "None");
    row("Price", money(l.price));
    row("Listed by", "<b>" + esc(l.sellerDiscord || l.sellerName || "PakMember") + "</b>");
    row("Listed on", new Date(l.createdAt).toLocaleDateString());

    modal.innerHTML =
      '<div class="modal-card ld-card">' +
        '<div class="sell-head"><h2>' + esc(l.rsn) + "</h2>" +
        '<button class="drawer-close" data-close-ld aria-label="Close">&times;</button></div>' +
        slideHtml +
        '<div class="ld-price">' + money(l.price) + "</div>" +
        '<div class="ld-table-wrap"><table class="ld-table">' + rows.join("") + "</table></div>" +
        '<button class="btn btn-primary btn-lg" style="width:100%" data-id="' + l.id + '" data-add-from-ld>Add to Cart</button>' +
      "</div>";
    modal.classList.remove("hidden");
  }

  function closeListingDetails() {
    var modal = document.getElementById("modal-listing-details");
    if (modal) modal.classList.add("hidden");
    var overlay = document.getElementById("overlay");
    if (overlay) overlay.classList.remove("show");
  }

  function moveCarousel(dir) {
    var car = document.querySelector("#modal-listing-details .ld-carousel");
    if (!car) return;
    var track = car.querySelector(".ld-track");
    var dots = car.querySelectorAll(".ld-dot");
    var total = dots.length;
    if (!total) return;
    var cur = parseInt(car.getAttribute("data-cslide"), 10) || 0;
    cur = (cur + dir + total) % total;
    car.setAttribute("data-cslide", cur);
    if (track) track.style.transform = "translateX(-" + cur * 100 + "%)";
    dots.forEach(function (d, i) { d.classList.toggle("active", i === cur); });
  }

  function setCarouselDot(i) {
    var car = document.querySelector("#modal-listing-details .ld-carousel");
    if (!car) return;
    var track = car.querySelector(".ld-track");
    var dots = car.querySelectorAll(".ld-dot");
    if (i < 0 || i >= dots.length) return;
    car.setAttribute("data-cslide", i);
    if (track) track.style.transform = "translateX(-" + i * 100 + "%)";
    dots.forEach(function (d, j) { d.classList.toggle("active", j === i); });
  }

  /* ---------------- Confirm modal for owner actions ---------------- */
  var confirmCallback = null;

  function openConfirmModal(message, onYes) {
    var overlay = document.getElementById("overlay");
    if (overlay) overlay.classList.add("show");
    confirmCallback = onYes;
    var modal = document.createElement("div");
    modal.className = "modal";
    modal.id = "modal-confirm";
    modal.innerHTML =
      '<div class="modal-card" style="max-width:380px; text-align:center">' +
        '<h2>Are you sure?</h2>' +
        '<p class="sub">' + message + "</p>" +
        '<div style="display:flex; gap:10px; margin-top:8px;">' +
          '<button class="btn btn-ghost btn-lg" style="flex:1" data-confirm-no>No</button>' +
          '<button class="btn btn-danger btn-lg" style="flex:1" data-confirm-yes>Yes</button>' +
        "</div>" +
      "</div>";
    document.body.appendChild(modal);
  }

  function closeConfirmModal() {
    var modal = document.getElementById("modal-confirm");
    if (modal) modal.remove();
    confirmCallback = null;
    var overlay = document.getElementById("overlay");
    if (overlay) overlay.classList.remove("show");
  }

  /* ---------------- Sell Account modal ---------------- */
  function openSellModal() {
    var user = getUser();
    if (!user) {
      toast("Please log in to list your account.");
      openAuth();
      return;
    }
    var modal = document.getElementById("modal-sell");
    if (!modal) return;
    modal.classList.remove("hidden");
    var overlay = document.getElementById("overlay");
    if (overlay) overlay.classList.add("show");
  }

  function closeSellModal() {
    var modal = document.getElementById("modal-sell");
    if (modal) modal.classList.add("hidden");
    var overlay = document.getElementById("overlay");
    if (overlay) overlay.classList.remove("show");
  }

  function resetSellForm() {
    var modal = document.getElementById("modal-sell");
    if (!modal) return;
    modal.querySelectorAll("input[type=text], input[type=number]").forEach(function (i) { i.value = ""; });
    modal.querySelectorAll('input[type=radio]').forEach(function (r) { r.checked = false; });
    modal.querySelectorAll(".yn-btn").forEach(function (b) { b.classList.remove("active"); });
    modal.querySelectorAll(".yn-extra").forEach(function (x) { x.style.display = "none"; });
    modal.querySelectorAll(".si-preview").forEach(function (p) {
      p.style.display = "none"; p.removeAttribute("src");
    });
    modal.querySelectorAll(".si-empty").forEach(function (s) { s.style.display = "block"; });
    modal.querySelectorAll(".sell-spec").forEach(function (s) { s.style.display = "none"; });
    var r = document.getElementById("sell-lookup-result");
    if (r) r.innerHTML = "";
    var vis = document.getElementById("sell-visible");
    if (vis) vis.checked = true;
  }

  function sellLookup() {
    var nameEl = document.getElementById("sell-rsn");
    var resEl = document.getElementById("sell-lookup-result");
    var name = (nameEl ? nameEl.value : "").trim();
    if (!name) { if (resEl) resEl.innerHTML = '<p class="hint err">Please type your account name first.</p>'; return; }
    if (resEl) resEl.innerHTML = '<p class="hint">Looking up <b>' + esc(name) + "</b> on the OSRS hiscores...</p>";
    fetch("/api/hiscore?name=" + encodeURIComponent(name))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!resEl) return;
        if (!d.found) {
          resEl.innerHTML = '<p class="hint err">No player named <b>' + esc(name) + "</b> was found on the OSRS hiscores.</p>";
          return;
        }
        resEl.innerHTML = '<div class="lookup-card">' +
          '<span class="lk-name">' + esc(d.name) + "</span>" +
          '<span class="lk-tag">Combat ' + d.combat + "</span>" +
          '<span class="lk-tag">Total ' + d.total + "</span>" +
          '<span class="lk-tag">Rank ' + (d.totalRank > 0 ? d.totalRank.toLocaleString() : "N/A") + "</span>" +
          "</div>";
      })
      .catch(function () {
        if (resEl) resEl.innerHTML = '<p class="hint err">Lookup failed. Please try again.</p>';
      });
  }

  function collectListing() {
    var get = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ""; };
    var rsn = get("sell-rsn");
    var price = parseFloat(get("sell-price"));
    if (!rsn) { toast("Please enter your account name."); return null; }
    if (!price || price <= 0) { toast("Please enter a price for the account."); return null; }
    var qcYes = document.querySelector('.yn-row[data-yn="qc"] .yn-btn.active');
    var dcYes = document.querySelector('.yn-row[data-yn="dc"] .yn-btn.active');
    var acctYes = document.querySelector('.yn-row[data-yn="acct"] .yn-btn.active');
    var offYes = document.querySelector('.yn-row[data-yn="off"] .yn-btn.active');
    if (!qcYes) { toast("Please answer the Quest Cape question."); return null; }
    if (!dcYes) { toast("Please answer the Diary Cape question."); return null; }
    if (!acctYes) { toast("Please select the account type."); return null; }
    if (!offYes) { toast("Please answer the offence question."); return null; }

    var diaryDetail = "";
    var diaryRadio = document.querySelector('input[name="diary"]:checked');
    if (dcYes.getAttribute("data-val") === "no") {
      if (!diaryRadio) { toast("Please pick how much diary is done."); return null; }
      diaryDetail = diaryRadio.value;
      if (diaryRadio.value === "specific") {
        var spec = get("sell-diary-spec");
        if (!spec) { toast("Please specify which diaries are done."); return null; }
        diaryDetail = "Specific diaries: " + spec;
      }
    }

    var images = [];
    var sellModal = document.getElementById("modal-sell");
    if (sellModal) {
      sellModal.querySelectorAll(".si-preview").forEach(function (p) {
        if (p.style.display !== "none" && p.getAttribute("src")) images.push(p.getAttribute("src"));
      });
    }

    var visibleBox = document.getElementById("sell-visible");
    return {
      rsn: rsn,
      price: price,
      questCape: qcYes.getAttribute("data-val") === "yes",
      qp: qcYes.getAttribute("data-val") === "no" ? parseInt(get("sell-qp"), 10) || 0 : null,
      diaryCape: dcYes.getAttribute("data-val") === "yes",
      diaryDetail: diaryDetail,
      kits: get("sell-kits"),
      untradeables: get("sell-untrad"),
      jagex: acctYes.getAttribute("data-val") === "jagex",
      offence: offYes.getAttribute("data-val") === "yes",
      offenceDetail: offYes.getAttribute("data-val") === "yes" ? get("sell-offence") : "",
      images: images,
      visible: visibleBox ? visibleBox.checked : true
    };
  }

  function setSellSubmitting(on) {
    var btn = document.getElementById("sell-submit");
    if (btn) {
      btn.disabled = on;
      btn.textContent = on ? "Uploading..." : "Submit Listing";
    }
    var overlay = document.getElementById("sell-uploading");
    if (overlay) overlay.style.display = on ? "flex" : "none";
  }

  function submitListing() {
    var listing = collectListing();
    if (!listing) return;
    var token = localStorage.getItem("paksquad_token");
    if (!token) {
      toast("Please log in to list your account.");
      openAuth();
      return;
    }
    setSellSubmitting(true);
    fetch("/api/listings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify(listing)
    })
      .then(function (r) {
        return r.json().then(function (d) { return { ok: r.ok, status: r.status, data: d }; });
      })
      .then(function (res) {
        if (!res.ok) {
          throw new Error((res.data && res.data.error) || "Listing failed (" + res.status + ")");
        }
        closeSellModal();
        resetSellForm();
        var grid = document.getElementById("product-grid");
        if (grid) renderAccountsPage(grid);
        toast("Listing published. Your account is now on the market.");
      })
      .catch(function (err) {
        toast(err.message || "Could not publish the listing.");
      })
      .finally(function () {
        setSellSubmitting(false);
      });
  }

  function toggleListingVisibility(id) {
    var token = localStorage.getItem("paksquad_token");
    if (!token) { openAuth(); return; }
    var l = CURRENT_LISTINGS.find(function (x) { return x.id === id; });
    if (!l) return;
    var action = l.visible ? "hide" : "show";
    openConfirmModal("Are you sure you want to " + action + " the listing for " + l.rsn + "?", function () {
      fetch("/api/listings/" + id, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token
        },
        body: JSON.stringify({ visible: !l.visible })
      })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (d.error) { toast(d.error); return; }
          var grid = document.getElementById("product-grid");
          if (grid) renderAccountsPage(grid);
          toast("Listing " + (l.visible ? "hidden" : "shown") + ".");
        });
    });
  }

  function deleteListing(id) {
    var token = localStorage.getItem("paksquad_token");
    if (!token) { openAuth(); return; }
    var listing = CURRENT_LISTINGS.find(function (x) { return x.id === id; });
    if (!listing) return;
    openConfirmModal("Remove the listing for " + listing.rsn + "? This cannot be undone.", function () {
      fetch("/api/listings/" + id, {
        method: "DELETE",
        headers: { "Authorization": "Bearer " + token }
      })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (d.error) { toast(d.error); return; }
          var grid = document.getElementById("product-grid");
          if (grid) renderAccountsPage(grid);
          toast("Listing removed.");
        });
    });
  }

  function buildFilterBar() {
    var bar = document.getElementById("filter-bar");
    if (!bar || !bar.getAttribute("data-filters")) return;
    var filters = bar.getAttribute("data-filters").split(",");
    bar.innerHTML = '<button class="filter-pill active" data-filter="all">All</button>' +
      filters.map(function (f) { return '<button class="filter-pill" data-filter="' + f + '">' + f + "</button>"; }).join("");
  }

  function applyFilters(page, filter) {
    var grid = document.getElementById("product-grid");
    if (!grid) return;
    var list = PRODUCTS[page] || [];
    var shown = filter === "all" ? list : list.filter(function (p) { return p.tag.toLowerCase() === filter.toLowerCase(); });
    grid.innerHTML = shown.length
      ? shown.map(productCard).join("")
      : '<p class="center text-muted mt-3">Nothing in this category yet — check back soon.</p>';
  }

  function setPageMeta() {
    var page = document.body.getAttribute("data-page");
    if (!page || !CATEGORY_META[page]) return;
    var h1 = document.querySelector(".page-hero h1");
    var p = document.querySelector(".page-hero p");
    if (h1) h1.textContent = CATEGORY_META[page].title;
    if (p) p.textContent = CATEGORY_META[page].desc;
    document.title = CATEGORY_META[page].title + " — PakSquad";
  }

  /* ---------------- Skill directory (OSRS wiki data) ---------------- */
  function skillDirCard(s) {
    var price = s.price99 > 0
      ? '<span class="price">from ' + money(s.price99) + '</span>'
      : '<span class="price">free / passive</span>';
    return '<div class="skill-card" data-cat="' + s.cat + '">' +
      '<div class="skill-head"><img src="' + s.icon + '" alt="' + s.name + ' icon" loading="lazy">' +
      '<div><h3>' + s.name + '</h3><span class="skill-cat">' + s.cat + '</span></div></div>' +
      '<p class="skill-intro">' + s.intro + '</p>' +
      '<div class="skill-methods"><b>Leveling mechanics:</b> ' + s.methods.join(" · ") + '</div>' +
      '<div class="skill-foot">' +
      '<span class="skill-xp">1 → 99 <b>13,034,431 XP</b></span>' +
      price + '</div></div>';
  }

  function renderSkillDirectory() {
    var el = document.getElementById("skill-directory");
    if (!el || !window.PakSkills) return;
    var active = "All";
    var bar = document.getElementById("skill-filters");
    if (bar) {
      var cats = ["All"];
      window.PakSkills.SKILLS.forEach(function (s) { if (cats.indexOf(s.cat) === -1) cats.push(s.cat); });
      bar.innerHTML = cats.map(function (c) {
        return '<button class="filter-pill' + (c === "All" ? " active" : "") + '" data-skill-filter="' + c + '">' + c + '</button>';
      }).join("");
    }
    el.innerHTML = window.PakSkills.SKILLS.map(skillDirCard).join("");
    document.querySelectorAll("[data-skill-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("[data-skill-filter]").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        active = b.getAttribute("data-skill-filter");
        document.querySelectorAll("#skill-directory .skill-card").forEach(function (c) {
          c.style.display = (active === "All" || c.getAttribute("data-cat") === active) ? "" : "none";
        });
      });
    });
  }

  function renderXpSection() {
    var el = document.getElementById("xp-section");
    if (!el || !window.PakSkills) return;
    var rows = [];
    for (var lvl = 1; lvl <= 99; lvl++) {
      var xp = window.PakSkills.xpForLevel(lvl).toLocaleString();
      rows.push("<tr><td>" + lvl + "</td><td>" + xp + "</td></tr>");
    }
    el.innerHTML =
      '<div class="xp-intro"><h3>OSRS XP & leveling mechanics</h3>' +
      '<p>XP follows the classic OSRS formula — every level takes roughly 10% more experience than the last. ' +
      'From level 92 onwards you have earned <b>half of all XP needed for 99</b> (6,517,253 / 13,034,431). ' +
      'Each skill\'s training mechanics come straight from the <a href="https://oldschool.runescape.wiki/w/Skills" target="_blank" rel="noopener">OSRS Wiki</a> and our verified boost method list.</p></div>' +
      '<div class="xp-table-wrap"><table class="xp-table"><thead><tr><th>Level</th><th>Cumulative XP</th></tr></thead>' +
      '<tbody>' + rows.join("") + '</tbody></table></div>';
  }

  /* ---------------- Event wiring ---------------- */
  document.addEventListener("click", function (e) {
    var t = e.target;

    if (t.closest("[data-open-sell]")) {
      e.preventDefault();
      openSellModal();
      return;
    }
    if (t.closest("[data-close-sell]")) {
      e.preventDefault();
      closeSellModal();
      resetSellForm();
      return;
    }
    if (t.closest("#sell-lookup-btn")) {
      e.preventDefault();
      sellLookup();
      return;
    }
    if (t.closest("#sell-submit")) {
      e.preventDefault();
      submitListing();
      return;
    }
    var toggleBtn = t.closest("[data-listing-toggle]");
    if (toggleBtn) {
      e.preventDefault();
      toggleListingVisibility(toggleBtn.getAttribute("data-listing-toggle"));
      return;
    }
    var delBtn = t.closest("[data-listing-del]");
    if (delBtn) {
      e.preventDefault();
      deleteListing(delBtn.getAttribute("data-listing-del"));
      return;
    }
    var viewBtn = t.closest("[data-listing-view]");
    if (viewBtn) {
      e.preventDefault();
      openListingDetails(viewBtn.getAttribute("data-listing-view"));
      return;
    }
    if (t.closest("[data-close-ld]")) {
      e.preventDefault();
      closeListingDetails();
      return;
    }
    if (t.closest("[data-ld-prev]")) { e.preventDefault(); moveCarousel(-1); return; }
    if (t.closest("[data-ld-next]")) { e.preventDefault(); moveCarousel(1); return; }
    var dotBtn = t.closest("[data-ld-dot]");
    if (dotBtn) { e.preventDefault(); setCarouselDot(parseInt(dotBtn.getAttribute("data-ld-dot"), 10)); return; }
    if (t.closest("[data-add-from-ld]")) {
      e.preventDefault();
      addToCart(t.closest("[data-add-from-ld]").getAttribute("data-id"));
      return;
    }
    if (t.closest("[data-confirm-yes]")) {
      e.preventDefault();
      var cb = confirmCallback;
      closeConfirmModal();
      if (cb) cb();
      return;
    }
    if (t.closest("[data-confirm-no]")) {
      e.preventDefault();
      closeConfirmModal();
      return;
    }
    var ynBtn = t.closest(".yn-btn");
    if (ynBtn) {
      e.preventDefault();
      var row = ynBtn.closest(".yn-row");
      var val = ynBtn.getAttribute("data-val");
      row.querySelectorAll(".yn-btn").forEach(function (b) { b.classList.remove("active"); });
      ynBtn.classList.add("active");
      var yn = row.getAttribute("data-yn");
      var extra = row.parentNode.querySelector('[data-yn-extra="' + yn + '"]');
      if (extra) {
        // "off" (offence) reveals details on Yes; others reveal on No.
        extra.style.display = (yn === "off" ? (val === "yes") : (val === "no")) ? "block" : "none";
      }
      if (yn === "acct" && extra) extra.style.display = "none";
      return;
    }
    var diagSpec = t.closest('input[type="radio"][value="specific"]');
    if (diagSpec) {
      var specInput = document.getElementById("sell-diary-spec");
      if (specInput) specInput.style.display = "block";
    } else if (t.closest('input[name="diary"]')) {
      var specInput2 = document.getElementById("sell-diary-spec");
      if (specInput2) specInput2.style.display = "none";
    }
    var sellImg = t.closest(".sell-img");
    if (sellImg) {
      var fileInput = sellImg.querySelector('input[type="file"]');
      if (fileInput) fileInput.click();
      return;
    }
    var viewOptBtn = t.closest(".view-service-options");
    if (viewOptBtn) {
      e.preventDefault();
      var sId = viewOptBtn.getAttribute("data-id");
      renderServiceDetailView(sId);
      return;
    }

    var addBtn = t.closest(".add");
    if (addBtn) { addToCart(addBtn.getAttribute("data-id")); return; }

    var rmBtn = t.closest("[data-rm]");
    if (rmBtn) { removeFromCart(rmBtn.getAttribute("data-rm")); return; }

    var filterPill = t.closest(".filter-pill");
    if (filterPill) {
      document.querySelectorAll(".filter-pill").forEach(function (p) { p.classList.remove("active"); });
      filterPill.classList.add("active");
      applyFilters(document.body.getAttribute("data-page"), filterPill.getAttribute("data-filter"));
      return;
    }

    var faqQ = t.closest(".faq-q");
    if (faqQ) {
      var item = faqQ.parentElement;
      var ans = item.querySelector(".faq-a");
      var open = item.classList.toggle("open");
      ans.style.maxHeight = open ? ans.scrollHeight + "px" : 0;
      return;
    }

    if (t.closest(".cart-btn") && !t.closest(".cart-btn").getAttribute("data-noopen")) {
      document.getElementById("cart-drawer").classList.add("show");
      document.getElementById("overlay").classList.add("show");
      return;
    }
    if (t.closest("[data-close-drawer]") || (t.classList.contains("overlay") && t.id === "overlay")) {
      document.getElementById("cart-drawer").classList.remove("show");
      document.getElementById("overlay").classList.remove("show");
      document.getElementById("modal-auth").classList.add("hidden");
      document.getElementById("modal-checkout").classList.add("hidden");
      closeLogoutConfirm();
      closeSellModal();
      closeListingDetails();
      closeConfirmModal();
      return;
    }
    if (t.closest("[data-checkout]")) { openCheckout(); return; }
    if (t.closest("[data-close-modal]")) {
      t.closest(".modal").classList.add("hidden");
      return;
    }
    if (t.id === "user-chip") {
      if (getUser()) {
        toggleUserMenu();
      } else {
        openAuth();
      }
      return;
    }
    if (t.closest("#wallet-chip")) {
      e.preventDefault();
      toggleWallet();
      return;
    }
    if (t.closest("#orders-chip")) {
      e.preventDefault();
      toggleOrders();
      return;
    }
    if (t.closest("#chat-chip")) {
      e.preventDefault();
      toggleChat();
      return;
    }
    if (t.closest("[data-chat-send]")) {
      e.preventDefault();
      sendChatMessage();
      return;
    }
    var chatThreadEl = t.closest("[data-chat-thread]");
    if (chatThreadEl) {
      e.preventDefault();
      CHAT_STAFF_THREAD = chatThreadEl.getAttribute("data-chat-thread");
      loadChat();
      return;
    }
    if (t.closest("[data-chat-back]")) {
      e.preventDefault();
      CHAT_STAFF_THREAD = null;
      loadChat();
      return;
    }
    var odCatEl = t.closest("[data-od-cat]");
    if (odCatEl) {
      e.preventDefault();
      ORDERS_CAT = odCatEl.getAttribute("data-od-cat");
      var dd = document.getElementById("orders-dropdown");
      if (dd) dd.innerHTML = buildOrdersDropdown();
      return;
    }
    if (t.closest("[data-od-clear]")) {
      e.preventDefault();
      openClearHistoryConfirm();
      return;
    }
    if (t.closest("[data-user-accounts]")) {
      e.preventDefault();
      closeUserMenu();
      var inPages = window.location.pathname.indexOf("/pages/") !== -1;
      window.location.href = (inPages ? "accounts.html" : "pages/accounts.html");
      return;
    }
    if (t.closest("[data-user-logout]")) {
      e.preventDefault();
      openLogoutConfirm();
      return;
    }
    if (t.closest("[data-logout-yes]")) {
      e.preventDefault();
      doLogout();
      return;
    }
    if (t.closest("[data-logout-no]")) {
      e.preventDefault();
      closeLogoutConfirm();
      return;
    }
    if (t.closest("[data-clear-history-yes]")) {
      e.preventDefault();
      doClearOrderHistory();
      return;
    }
    if (t.closest("[data-clear-history-no]")) {
      e.preventDefault();
      closeClearHistoryConfirm();
      return;
    }
    if (t.closest("[data-discord-login]")) {
      e.preventDefault();
      // Start the Discord OAuth2 flow on the server.
      window.location.href = "/api/auth/discord";
      return;
    }
    if (t.closest("[data-guest-login]")) {
      e.preventDefault();
      var nameInput = document.getElementById("guest-name");
      var name = (nameInput && nameInput.value.trim()) || "PakMember";
      localStorage.setItem(USER_KEY, JSON.stringify({ name: name }));
      updateUserChip();
      closeAuth();
      toast("Welcome to PakSquad, " + name + "!");
      return;
    }
    if (t.closest("[data-apply-promo]")) {
      var input = document.getElementById("promo-input");
      if (input && input.value.trim().toUpperCase() === PROMO_CODE) {
        sessionStorage.setItem("paksquad_promo", "1");
        renderOrderSummary();
        toast("Promo " + PROMO_CODE + " applied — " + PROMO_PCT + "% off!");
      } else {
        toast("Invalid promo code.", false);
      }
      return;
    }
    if (t.closest("[data-place-order]")) {
      e.preventDefault();
      var u = getUser();
      var name = document.getElementById("co-name").value.trim() || (u && u.name) || "PakMember";
      var email = document.getElementById("co-email").value.trim();
      if (!email || email.indexOf("@") === -1) { toast("Please enter a valid email.", false); return; }
      var discordUser = (document.getElementById("co-discord") && document.getElementById("co-discord").value.trim()) || "";
      // Record the order on the server so the owner sees member orders.
      var items = getCart().map(function (i) { return { id: i.id, name: i.name, price: i.price, qty: i.qty }; });
      var sub = cartTotal();
      var promoApplied = sessionStorage.getItem("paksquad_promo") === "1";
      var discount = promoApplied ? sub * PROMO_PCT / 100 : 0;
      var headers = { "Content-Type": "application/json" };
      var token = localStorage.getItem("paksquad_token");
      if (token) headers.Authorization = "Bearer " + token;
      fetch("/api/orders", {
        method: "POST",
        headers: headers,
        body: JSON.stringify({
          name: name,
          email: email,
          items: items,
          total: Math.round((sub - discount) * 100) / 100,
          discountPct: promoApplied ? PROMO_PCT : 0
        })
      }).then(function (r) { return r.json().catch(function () { return null; }); })
        .then(function (res) {
          var orderId = res && res.order ? res.order.id : null;
          if (orderId) {
            // Open a private Discord ticket with the order details.
            return fetch("/api/discord/ticket", {
              method: "POST",
              headers: headers,
              body: JSON.stringify({
                orderId: orderId,
                name: name,
                email: email,
                items: items,
                total: Math.round((sub - discount) * 100) / 100,
                discountPct: promoApplied ? PROMO_PCT : 0,
                discordUsername: discordUser
              })
            }).then(function (tr) { return tr.json().catch(function () { return {}; }); });
          }
          return null;
        }).catch(function () { return null; }).then(function (ticket) {
          document.getElementById("modal-checkout").classList.add("hidden");
          localStorage.removeItem(CART_KEY);
          sessionStorage.removeItem("paksquad_promo");
          renderCart();
          if (ticket && ticket.ticketUrl) {
            toast("Order confirmed! Ticket created: join Discord below.");
            window.open(DISCORD_LINK, "_blank", "noopener");
            window.open(ticket.ticketUrl, "_blank", "noopener");
          } else {
            toast("Order confirmed! Check your email for delivery details. Thanks, " + name + "!");
            window.open(DISCORD_LINK, "_blank", "noopener");
          }
        });
      return;
    }
    if (t.closest("[data-copy-discord]")) {
      var link = DISCORD_LINK;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).then(function () { toast("Discord link copied! Opening server…"); }).catch(function () {});
      }
      window.open(link, "_blank", "noopener");
      return;
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.getElementById("cart-drawer").classList.remove("show");
      document.getElementById("overlay").classList.remove("show");
      document.querySelectorAll(".modal").forEach(function (m) { m.classList.add("hidden"); });
      closeUserMenu();
      closeWallet();
      closeOrders();
      closeChat();
      closeLogoutConfirm();
      closeSellModal();
      closeListingDetails();
      closeConfirmModal();
      closeClearHistoryConfirm();
    }
    if (e.key === "Enter") {
      var chatInput = document.getElementById("chat-msg-input");
      if (chatInput && document.activeElement === chatInput) {
        e.preventDefault();
        sendChatMessage();
      }
    }
  });

  // Close the user dropdown when clicking outside of it.
  document.addEventListener("click", function (e) {
    var dd = document.getElementById("user-menu-dropdown");
    if (!dd || !dd.classList.contains("show")) return;
    var wrap = document.getElementById("user-menu-wrap");
    if (wrap && !wrap.contains(e.target)) closeUserMenu();
  });

  // Close the wallet dropdown when clicking outside of it.
  document.addEventListener("click", function (e) {
    var wdd = document.getElementById("wallet-dropdown");
    if (!wdd || !wdd.classList.contains("show")) return;
    var wwrap = document.getElementById("wallet-wrap");
    if (wwrap && !wwrap.contains(e.target)) closeWallet();
  });

  // Close the orders dropdown when clicking outside of it.
  document.addEventListener("click", function (e) {
    var odd = document.getElementById("orders-dropdown");
    if (!odd || !odd.classList.contains("show")) return;
    var owrap = document.getElementById("orders-wrap");
    if (owrap && !owrap.contains(e.target)) closeOrders();
  });

  // Close the chat dropdown when clicking outside of it.
  document.addEventListener("click", function (e) {
    var cdd = document.getElementById("chat-dropdown");
    if (!cdd || !cdd.classList.contains("show")) return;
    var cwrap = document.getElementById("chat-wrap");
    if (cwrap && !cwrap.contains(e.target)) closeChat();
  });

  /* ---------------- Init ---------------- */
  function init() {
    var page = document.body.getAttribute("data-page");
    if (page === "owner") return; // owner page loads this file only for catalog data
    setPageMeta();
    handleOAuthCallback();
    handleLoggedInLoginPage();
    buildFilterBar();
    buildProductPage();
    renderCart();
    updateUserChip();
    renderSkillDirectory();
    renderXpSection();

    // Owner price overrides arrive async after first render — re-render once they load.
    document.addEventListener("paksquad-settings-loaded", function () {
      var p = document.body.getAttribute("data-page");
      if (p === "services") renderManualBoostsServicesPage();
      else if (p !== "accounts") buildProductPage();
    });

    ensureDiscordBadge();
    loadDiscordBadge();
    addNavIcons();

    document.addEventListener("change", function (e) {
      var t = e.target;
      if (t && t.matches && t.matches('.sell-img input[type="file"]')) {
        var file = t.files && t.files[0];
        if (!file) return;
        var label = t.closest(".sell-img");
        var reader = new FileReader();
        var spinner = document.createElement("div");
        spinner.className = "sell-img-loading";
        spinner.innerHTML = '<div class="spinner"></div>';
        if (label) label.appendChild(spinner);
        reader.onload = function () {
          if (!label) return;
          if (spinner.parentNode) spinner.parentNode.removeChild(spinner);
          var empty = label.querySelector(".si-empty");
          var prev = label.querySelector(".si-preview");
          if (empty) empty.style.display = "none";
          if (prev) { prev.src = reader.result; prev.style.display = "block"; }
        };
        reader.onerror = function () {
          if (spinner.parentNode) spinner.parentNode.removeChild(spinner);
        };
        reader.readAsDataURL(file);
      }
    });

    document.addEventListener("change", function (e) {
      var t = e.target;
      if (t && t.matches && t.matches('input[name="diary"]')) {
        var spec = document.getElementById("sell-diary-spec");
        if (spec) spec.style.display = t.value === "specific" ? "block" : "none";
      }
    });
  }

  /**
   * If a signed-in user opens the login page, don't show the login form again.
   * Show a friendly "already signed in" card instead, with a sign-out action.
   */
  function handleLoggedInLoginPage() {
    var page = document.body.getAttribute("data-page");
    if (page !== "login") return;
    // If we just came back from the OAuth redirect, keep the success card visible.
    if (new URLSearchParams(window.location.search).get("token")) return;

    var u = getUser();
    if (!u) return;

    var card = document.querySelector(".auth-card");
    if (!card) return;
    var statusEl = document.getElementById("login-status");
    card.innerHTML =
      '<div class="icon" style="margin:0 auto 16px; width:56px; height:56px; font-size:1.8rem">🎮</div>' +
      '<h2>Already signed in</h2>' +
      '<p class="sub">You are logged in as <b>' + (u.name || "PakMember") + '</b>.</p>' +
      (statusEl ? '<p class="auth-note" id="login-status">Use the profile menu in the header to sign out.</p>' : '') +
      '<a href="../index.html" class="btn btn-primary btn-lg" style="width:100%">Back to Home</a>';
  }

  /**
   * Handle the Discord OAuth redirect: /pages/login.html?token=JWT
   * Stores the token + user info, fetches full profile, shows a toast.
   */
  function handleOAuthCallback() {
    var params = new URLSearchParams(window.location.search);
    var token = params.get("token");
    var err = params.get("error");

    if (err) {
      var statusEl = document.getElementById("login-status");
      if (statusEl) statusEl.textContent = "Discord login failed (" + err + "). Please try again.";
      return;
    }
    if (!token) return;

    // Save token immediately so other pages see the session.
    localStorage.setItem("paksquad_token", token);
    // Decode the JWT payload (middle segment) for a name to show right away.
    try {
      var payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
      localStorage.setItem(USER_KEY, JSON.stringify({
        name: payload.name || "PakMember",
        email: payload.email || null,
        id: payload.sub || null,
        avatarUrl: null
      }));
    } catch (e) { /* fall through — /api/auth/me will complete the profile */ }

    // Fetch the full profile (avatar, discord username) from the server.
    fetch("/api/auth/me", {
      headers: { Authorization: "Bearer " + token }
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (user) {
        if (user) {
          localStorage.setItem(USER_KEY, JSON.stringify({
            name: user.name || "PakMember",
            email: user.email || null,
            id: user.id || null,
            avatarUrl: user.avatarUrl || null,
            role: user.role || "user"
          }));
        }
        updateUserChip();
        var statusEl = document.getElementById("login-status");
        if (statusEl) statusEl.textContent = "Signed in with Discord. Welcome, " + (user ? user.name : "PakMember") + "!";
        if (window.toast) toast("Welcome to PakSquad!");
        // Clean the URL so the token is not left in the address bar.
        history.replaceState(null, "", window.location.pathname);
      })
      .catch(function () {
        updateUserChip();
        history.replaceState(null, "", window.location.pathname);
      });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.PakSquad = {
    addToCart: addToCart,
    removeFromCart: removeFromCart,
    renderCart: renderCart,
    toast: toast,
    getCart: getCart,
    openCart: function () {
      document.getElementById("cart-drawer").classList.add("show");
      document.getElementById("overlay").classList.add("show");
    },
    openAuth: openAuth,
    money: money,
    PRODUCTS: PRODUCTS,
    SERVICE_OPTIONS: SERVICE_OPTIONS
  };

  // Used by quests-data.js / skills pages to push items into the same cart.
  window.PakSquadCart = {
    addItem: function (item) {
      var cart = getCart();
      var cartId = "ext-" + String(item.id || item.name || "item").toLowerCase().replace(/[^a-z0-9]+/g, "-");
      var name = String(item.name || "Item");
      var price = parseFloat(item.price) || 0;
      var qty = parseInt(item.qty, 10) || 1;
      var found = null;
      for (var i = 0; i < cart.length; i++) if (cart[i].id === cartId) found = cart[i];
      if (found) found.qty += qty;
      else cart.push({ id: cartId, img: item.img || null, emoji: item.emoji || null, name: name, price: price, qty: qty });
      setCart(cart);
      renderCart();
      toast("Added to cart: " + name);
      var drawer = document.getElementById("cart-drawer");
      var overlay = document.getElementById("overlay");
      if (drawer) drawer.classList.add("show");
      if (overlay) overlay.classList.add("show");
    }
  };
})();
