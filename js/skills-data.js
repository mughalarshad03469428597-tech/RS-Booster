(function () {
  "use strict";

  var XP_TABLE = {
    1: 0, 2: 83, 3: 174, 4: 276, 5: 388, 6: 512, 7: 650, 8: 801, 9: 969, 10: 1154,
    11: 1358, 12: 1584, 13: 1833, 14: 2107, 15: 2411, 16: 2746, 17: 3115, 18: 3523, 19: 3973, 20: 4470,
    21: 5018, 22: 5624, 23: 6291, 24: 7028, 25: 7842, 26: 8740, 27: 9730, 28: 10824, 29: 12031, 30: 13363,
    31: 14833, 32: 16456, 33: 18247, 34: 20224, 35: 22406, 36: 24815, 37: 27473, 38: 30408, 39: 33648, 40: 37224,
    41: 41171, 42: 45529, 43: 50339, 44: 55649, 45: 61512, 46: 67983, 47: 75127, 48: 83014, 49: 91721, 50: 101333,
    51: 111945, 52: 123660, 53: 136594, 54: 150872, 55: 166636, 56: 184040, 57: 203254, 58: 224466, 59: 247886, 60: 273742,
    61: 302288, 62: 333804, 63: 368599, 64: 407015, 65: 449428, 66: 496254, 67: 547953, 68: 605032, 69: 668051, 70: 737627,
    71: 814445, 72: 899257, 73: 992895, 74: 1096278, 75: 1210421, 76: 1336443, 77: 1475581, 78: 1629200, 79: 1798808, 80: 1986068,
    81: 2192818, 82: 2421087, 83: 2673114, 84: 2951373, 85: 3258594, 86: 3597792, 87: 3972294, 88: 4385776, 89: 4842295, 90: 5346332,
    91: 5902831, 92: 6517253, 93: 7195629, 94: 7944614, 95: 8771558, 96: 9684577, 97: 10692629, 98: 11805606, 99: 13034431
  };

  var SKILLS = [
    { id: "attack", name: "Attack", icon: "../assets/skills/attack.png", cat: "Combat", price99: 62.99,
      intro: "Attack is a player's accuracy in melee combat. Raising your Attack level lets you deal damage more consistently and wield weapons made of stronger materials.",
      methods: ["Sulphur Naguas", "Nightmare Zone", "Gemstone Crabs", "Sand Crabs", "Slayer Tasks"] },
    { id: "strength", name: "Strength", icon: "../assets/skills/strength.png", cat: "Combat", price99: 62.99,
      intro: "Strength is a player's power in melee combat. It raises your max hit, helping you deal more damage than Attack or Defence training.",
      methods: ["Sulphur Naguas", "Nightmare Zone", "Gemstone Crabs", "Sand Crabs", "Slayer Tasks"] },
    { id: "defence", name: "Defence", icon: "../assets/skills/defence.png", cat: "Combat", price99: 62.99,
      intro: "Defence grants protection in all forms of combat and determines which armour you are able to wear, as most equipment has a Defence requirement.",
      methods: ["Sulphur Naguas", "Nightmare Zone", "Sand Crabs", "Gemstone Crabs", "Slayer Tasks"] },
    { id: "ranged", name: "Ranged", icon: "../assets/skills/ranged.png", cat: "Combat", price99: 62.99,
      intro: "Ranged uses bows, crossbows, blowpipes and thrown weapons to damage opponents from a distance. Ranged armour is mostly made from animal hides.",
      methods: ["Cannoning", "Chinning", "Nightmare Zone", "Monkey Madness Tunnels", "Sand Crabs"] },
    { id: "prayer", name: "Prayer", icon: "../assets/skills/prayer.png", cat: "Combat", price99: 34.99,
      intro: "Prayer is trained by using bones in various ways. Burial, gilded altars, the Chaos Temple altar, Ectofuntus and the Libation bowl all grant prayer XP.",
      methods: ["Superior Dragon Bones", "Gilded Altar", "Dragon Bones", "Wilderness Chaos Altar", "Ectofuntus"] },
    { id: "magic", name: "Magic", icon: "../assets/skills/magic.png", cat: "Combat", price99: 64.99,
      intro: "Magic lets players cast spells for combat, teleportation, alchemy and utility. It is one of the three combat classes in Old School RuneScape.",
      methods: ["Bursting (Ancient)", "High Alching", "Splashing", "Teleporting", "Barraging (Ancient)"] },
    { id: "hitpoints", name: "Hitpoints", icon: "../assets/skills/hitpoints.png", cat: "Combat", price99: 0,
      intro: "Hitpoints represent a player's health; if they reach zero the player dies. You start with 1,154 XP (level 10) on Tutorial Island, and it levels passively through combat.",
      methods: ["Trained automatically during all combat training"] },
    { id: "runecraft", name: "Runecraft", icon: "../assets/skills/runecraft.png", cat: "Artisan", price99: 159.99,
      intro: "Runecraft lets players craft runes for Magic by bringing essence to runic altars, found using talismans. Guardians of the Rift made training far more accessible.",
      methods: ["Guardians of the Rift", "Lava Runes", "Zeah Blood Runes", "Zeah Soul Runes", "Abyss Nature Runes"] },
    { id: "crafting", name: "Crafting", icon: "../assets/skills/crafting.png", cat: "Artisan", price99: 57.99,
      intro: "Crafting allows players to create jewellery, pottery, armour and more for use or trade. The Crafting Guild sits north-west of Rimmington.",
      methods: ["Cutting Gems", "Battlestaves", "Green D'hide Bodies", "Molten Glass", "Silver Jewellery"] },
    { id: "mining", name: "Mining", icon: "../assets/skills/mining.png", cat: "Gathering", price99: 184.99,
      intro: "Mining lets players obtain ores and gems from rocks. Higher levels improve your chance of successfully extracting ore, which feeds Smithing.",
      methods: ["Motherlode Mine", "Shooting Stars", "Powermining", "Volcanic Mine", "Blast Mining"] },
    { id: "smithing", name: "Smithing", icon: "../assets/skills/smithing.png", cat: "Artisan", price99: 46.99,
      intro: "Smithing is the companion skill of Mining. Ores are smelted into bars at furnaces, then hammered into weapons, armour and other metal items.",
      methods: ["Blast Furnace", "Gold Bars", "Giants' Foundry", "Cannonballs", "Platebodies"] },
    { id: "fishing", name: "Fishing", icon: "../assets/skills/fishing.png", cat: "Gathering", price99: 137.99,
      intro: "Fishing involves catching fish from spots around Gielinor. Higher levels unlock more fish, better catch rates and new mechanisms such as aerial fishing.",
      methods: ["Barbarian Fishing", "Tempoross", "Drift Net Fishing", "Karambwan Fishing", "Aerial Fishing"] },
    { id: "cooking", name: "Cooking", icon: "../assets/skills/cooking.png", cat: "Artisan", price99: 54.99,
      intro: "Cooking makes raw food edible and heals hitpoints when eaten. Depending on your level, food sometimes burns — ranges burn less often than fires.",
      methods: ["Wines", "Best Fish Available", "Swamp Tar", "Trouble Brewing", "Hosidius Range"] },
    { id: "firemaking", name: "Firemaking", icon: "../assets/skills/firemaking.png", cat: "Artisan", price99: 74.99,
      intro: "Firemaking is the artisan companion skill of Woodcutting, used to light fires. It is commonly trained at Wintertodt and through quest requirements.",
      methods: ["Wintertodt", "Redwood Logs", "Magic Logs", "Burning Logs"] },
    { id: "woodcutting", name: "Woodcutting", icon: "../assets/skills/woodcutting.png", cat: "Gathering", price99: 112.99,
      intro: "Woodcutting primarily involves chopping trees for logs used in Fletching, Firemaking and Construction. Higher levels unlock new trees and faster axes.",
      methods: ["Teak Trees", "Redwood Trees", "Blisterwood", "Forestry Events", "Willows"] },
    { id: "agility", name: "Agility", icon: "../assets/skills/agility.png", cat: "Support", price99: 199.99,
      intro: "Agility unlocks shortcuts around Gielinor, restores run energy faster and slows run energy drain. The graceful outfit is one of its most valued rewards.",
      methods: ["Rooftop Courses", "Prifddinas Course", "Sepulchre", "Wilderness Agility"] },
    { id: "herblore", name: "Herblore", icon: "../assets/skills/herblore.png", cat: "Artisan", price99: 34.99,
      intro: "Herblore allows players to make potions from herbs and secondary ingredients. Potions give temporary skill boosts and other powerful status effects.",
      methods: ["Fastest Pots", "Mixology", "Cleaning Herbs"] },
    { id: "thieving", name: "Thieving", icon: "../assets/skills/thieving.png", cat: "Support", price99: 132.99,
      intro: "Thieving lets players steal coins and items from stalls, chests and NPCs, and also unlock doors and disarm traps across Gielinor.",
      methods: ["Ardougne Knights", "Blackjacking", "Master Farmer", "Stealing Artefacts", "Menaphite Thugs"] },
    { id: "fletching", name: "Fletching", icon: "../assets/skills/fletching.png", cat: "Artisan", price99: 18.99,
      intro: "Fletching creates ranged weapons and ammunition. Its products feed High Alchemy, making it one of the cheapest skills to boost to 99.",
      methods: ["Darts", "Bows", "Bolts"] },
    { id: "slayer", name: "Slayer", icon: "../assets/skills/slayer.png", cat: "Combat", price99: 224.99,
      intro: "Slayer lets players kill monsters that are otherwise untargetable. A Slayer Master assigns tasks, and rewards unlock more dangerous, valuable creatures.",
      methods: ["High-Level Tasks", "Barrage/Burst Tasks", "Cannon Tasks", "Best Slayer Master", "Med-Level Tasks"] },
    { id: "farming", name: "Farming", icon: "../assets/skills/farming.png", cat: "Gathering", price99: 62.99,
      intro: "Farming involves planting seeds and harvesting crops — from fruit, vegetables and herbs to trees, cacti, mushrooms and even coral.",
      methods: ["Tithe Farm", "Tree Runs", "Herb Runs", "Giant Seaweed", "Special Patches"] },
    { id: "construction", name: "Construction", icon: "../assets/skills/construction.png", cat: "Artisan", price99: 34.99,
      intro: "Construction lets players build and furnish their own house. Buy a house from an estate agent (from 1,000 coins) and start with a 40 Magic requirement plan.",
      methods: ["Mahogany Homes", "Oak Furniture", "Teak Furniture", "Mahogany Furniture"] },
    { id: "hunter", name: "Hunter", icon: "../assets/skills/hunter.png", cat: "Gathering", price99: 274.99,
      intro: "Hunter is a members-only skill where players catch animals and creatures using traps and hunting equipment, earning pelts, chins and other rewards.",
      methods: ["Black Chinchompas", "Red Chinchompas", "Herbiboar", "Salamanders", "Bird Snares"] },
    { id: "sailing", name: "Sailing", icon: "../assets/skills/sailing.png", cat: "Support", price99: 178.99,
      intro: "Sailing is the newest skill, exclusive to Old School RuneScape (released 19 Nov 2025). Players captain boats, sail the seas and complete trials. Begin by completing the quest Pandemonium.",
      methods: ["Barracuda Trials", "Jubbly Jive Trials", "Shipwreck Salvaging"] }
  ];

  var SKILL_META = {
    title: "Skill Powerleveling",
    desc: "99s and maxed stats, done properly by real players.",
    xpNote: "Prices per skill reflect level 1 to 99 (13,034,431 XP) based on our manualboosts.com-sourced per-1K XP rates. Cheapest method listed; final quote confirmed in Discord."
  };

  /* Default pricing: base rate per 1,000 XP (Main account) per skill.
     Two level brackets per skill: rates[0] = level 1-70, rates[1] = level 70-99.
     Sourced from manualboosts.com public rates. Owners can override everything
     from the Owner Control panel (stored in localStorage paksquad_owner). */
  var DEFAULT_PRICE_RATE = {
    attack: [0.0126, 0.0048],
    strength: [0.0126, 0.0048],
    defence: [0.0126, 0.0048],
    ranged: [0.0126, 0.0048],
    prayer: [0.0031, 0.0026],
    magic: [0.0166, 0.005],
    hitpoints: [0.1, 0.1],
    runecraft: [0.027, 0.0125],
    crafting: [0.007, 0.0045],
    mining: [0.0225, 0.0144],
    smithing: [0.005, 0.0036],
    fishing: [0.0121, 0.0107],
    cooking: [0.0048, 0.0043],
    firemaking: [0.0072, 0.0058],
    woodcutting: [0.013, 0.0088],
    agility: [0.023, 0.016],
    herblore: [0.0031, 0.0027],
    thieving: [0.0135, 0.0104],
    fletching: [0.0036, 0.0015],
    slayer: [0.0338, 0.0175],
    farming: [0.019, 0.005],
    construction: [0.0072, 0.0027],
    hunter: [0.027, 0.0216],
    sailing: [0.0297, 0.0137]
  };

  var PRICING_DEFAULTS = {
    accountMult: { Main: 1, Ironman: 1.2, HCIM: 1.5 },
    discountPct: 0,
    brackets: [
      { to: 70, label: "Level 1-70" },
      { to: 99, label: "Level 70-99" }
    ],
    skills: {}
  };

  SKILLS.forEach(function (s) {
    PRICING_DEFAULTS.skills[s.id] = {
      enabled: true,
      rates: DEFAULT_PRICE_RATE[s.id] || [0.01, 0.005]
    };
  });

  window.PakSkills = {
    XP_TABLE: XP_TABLE,
    SKILLS: SKILLS,
    SKILL_META: SKILL_META,
    PRICING_DEFAULTS: PRICING_DEFAULTS,
    xpForLevel: function (l) { return XP_TABLE[l] || 0; },
    xpBetween: function (a, b) { return XP_TABLE[b] - XP_TABLE[a]; }
  };
})();
