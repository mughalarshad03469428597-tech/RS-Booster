const fs = require('fs');
const path = require('path');
const https = require('https');

const services = [
  // Minigames
  { id: "svc-ba", folder: "minigames_icon", file: "barbarian_assault.png", url: "https://oldschool.runescape.wiki/images/Fighter_torso_detail.png" },
  { id: "svc-wt", folder: "minigames_icon", file: "wintertodt.png", url: "https://oldschool.runescape.wiki/images/Tome_of_fire_detail.png" },
  { id: "svc-wg", folder: "minigames_icon", file: "warrior_guild.png", url: "https://oldschool.runescape.wiki/images/Dragon_defender_detail.png" },
  { id: "svc-tf", folder: "minigames_icon", file: "tithe_farm.png", url: "https://oldschool.runescape.wiki/images/Seed_dibber_detail.png" },
  { id: "svc-tp", folder: "minigames_icon", file: "tempoross.png", url: "https://oldschool.runescape.wiki/images/Spirit_angler_top_detail.png" },
  { id: "svc-tt", folder: "minigames_icon", file: "temple_trekking.png", url: "https://oldschool.runescape.wiki/images/Lumberjack_hat_detail.png" },
  { id: "svc-gotr", folder: "minigames_icon", file: "guardians_of_the_rift.png", url: "https://oldschool.runescape.wiki/images/Abyssal_lantern_detail.png" },
  { id: "svc-pc", folder: "minigames_icon", file: "pest_control.png", url: "https://oldschool.runescape.wiki/images/Void_knight_top_detail.png" },
  { id: "svc-ma", folder: "minigames_icon", file: "mage_arena.png", url: "https://oldschool.runescape.wiki/images/Imbued_god_cape_detail.png" },
  { id: "svc-chompy", folder: "minigames_icon", file: "chompy_bird.png", url: "https://oldschool.runescape.wiki/images/Chompy_chick_detail.png" },
  { id: "svc-tb", folder: "minigames_icon", file: "trouble_brewing.png", url: "https://oldschool.runescape.wiki/images/Brewing_vat_detail.png" },
  { id: "svc-cw", folder: "minigames_icon", file: "castle_wars.png", url: "https://oldschool.runescape.wiki/images/Decorative_armour_%28gold_top%29_detail.png" },
  { id: "svc-sw", folder: "minigames_icon", file: "soul_wars.png", url: "https://oldschool.runescape.wiki/images/Zeal_token_detail.png" },
  { id: "svc-barrows", folder: "minigames_icon", file: "barrows.png", url: "https://oldschool.runescape.wiki/images/Dharok%27s_helm_detail.png" },
  { id: "svc-vm", folder: "minigames_icon", file: "volcanic_mine.png", url: "https://oldschool.runescape.wiki/images/Volcanic_mine_teleport_detail.png" },
  { id: "svc-bf", folder: "minigames_icon", file: "blast_furnace.png", url: "https://oldschool.runescape.wiki/images/Ice_gloves_detail.png" },
  { id: "svc-mh", folder: "minigames_icon", file: "mahogany_homes.png", url: "https://oldschool.runescape.wiki/images/Plank_sack_detail.png" },
  { id: "svc-rd", folder: "minigames_icon", file: "rogues_den.png", url: "https://oldschool.runescape.wiki/images/Rogue_top_detail.png" },
  { id: "svc-gr", folder: "minigames_icon", file: "gnome_restaurant.png", url: "https://oldschool.runescape.wiki/images/Mint_cake_detail.png" },
  { id: "svc-lms", folder: "minigames_icon", file: "last_man_standing.png", url: "https://oldschool.runescape.wiki/images/Victors_cape_1000_detail.png" },
  { id: "svc-sm", folder: "minigames_icon", file: "shades_of_mortton.png", url: "https://oldschool.runescape.wiki/images/Zealot_robe_top_detail.png" },

  // Bundles
  { id: "svc-bnd-1", folder: "bundles_icon", file: "ironman_starter.png", url: "https://oldschool.runescape.wiki/images/Graceful_top_detail.png" },
  { id: "svc-bnd-2", folder: "bundles_icon", file: "quest_skill_combo.png", url: "https://oldschool.runescape.wiki/images/Quest_point_cape_detail.png" },
  { id: "svc-bnd-3", folder: "bundles_icon", file: "raids_ready.png", url: "https://oldschool.runescape.wiki/images/Olmlet_detail.png" },
  { id: "svc-bnd-4", folder: "bundles_icon", file: "mid_game_bossing.png", url: "https://oldschool.runescape.wiki/images/Dragon_scimitar_detail.png" },
  { id: "svc-bnd-5", folder: "bundles_icon", file: "skilling_outfit_master.png", url: "https://oldschool.runescape.wiki/images/Lumberjack_hat_detail.png" },
  { id: "svc-bnd-6", folder: "bundles_icon", file: "max_combat_prep.png", url: "https://oldschool.runescape.wiki/images/Bandos_chestplate_detail.png" },

  // Bossing / PvM
  { id: "svc-cox", folder: "bossing_icon", file: "chambers_of_xeric.png", url: "https://oldschool.runescape.wiki/images/Olmlet_detail.png" },
  { id: "svc-tob", folder: "bossing_icon", file: "theatre_of_blood.png", url: "https://oldschool.runescape.wiki/images/Avernic_defender_detail.png" },
  { id: "svc-toa", folder: "bossing_icon", file: "tombs_of_amascut.png", url: "https://oldschool.runescape.wiki/images/Elidinis%27_ward_detail.png" },
  { id: "svc-vz", folder: "bossing_icon", file: "vorkath_zulrah.png", url: "https://oldschool.runescape.wiki/images/Vorkath%27s_head_detail.png" },
  { id: "svc-gwd", folder: "bossing_icon", file: "god_wars_dungeon.png", url: "https://oldschool.runescape.wiki/images/Bandos_chestplate_detail.png" },
  { id: "svc-muspah", folder: "bossing_icon", file: "muspah_leviathan.png", url: "https://oldschool.runescape.wiki/images/Venator_shard_detail.png" },
  { id: "svc-nightmare", folder: "bossing_icon", file: "nightmare.png", url: "https://oldschool.runescape.wiki/images/Inquisitor%27s_hauberk_detail.png" },
  { id: "svc-corp", folder: "bossing_icon", file: "corporeal_beast.png", url: "https://oldschool.runescape.wiki/images/Elysian_spirit_shield_detail.png" },

  // Corrupted Gauntlet
  { id: "svc-cg-n", folder: "corrupted_gauntlet_icon", file: "gauntlet_normal.png", url: "https://oldschool.runescape.wiki/images/Gauntlet_cape_detail.png" },
  { id: "svc-cg-c", folder: "corrupted_gauntlet_icon", file: "corrupted_gauntlet.png", url: "https://oldschool.runescape.wiki/images/Youngllef_detail.png" },
  { id: "svc-cg-pkg", folder: "corrupted_gauntlet_icon", file: "cg_enhanced_seed.png", url: "https://oldschool.runescape.wiki/images/Enhanced_weapon_seed_detail.png" },

  // Firecapes / Infernal
  { id: "svc-inf", folder: "firecapes_icon", file: "infernal_cape.png", url: "https://oldschool.runescape.wiki/images/Infernal_cape_detail.png" },
  { id: "svc-fc", folder: "firecapes_icon", file: "fire_cape.png", url: "https://oldschool.runescape.wiki/images/Fire_cape_detail.png" },
  { id: "svc-quiv", folder: "firecapes_icon", file: "dizanas_quiver.png", url: "https://oldschool.runescape.wiki/images/Dizana%27s_quiver_detail.png" },

  // Achievement Diaries
  { id: "svc-dia-ard", folder: "diaries_icon", file: "ardougne_diary.png", url: "https://oldschool.runescape.wiki/images/Ardougne_cloak_4_detail.png" },
  { id: "svc-dia-lum", folder: "diaries_icon", file: "lumbridge_diary.png", url: "https://oldschool.runescape.wiki/images/Explorer%27s_ring_4_detail.png" },
  { id: "svc-dia-var", folder: "diaries_icon", file: "varrock_diary.png", url: "https://oldschool.runescape.wiki/images/Varrock_armour_4_detail.png" },
  { id: "svc-dia-mor", folder: "diaries_icon", file: "morytania_diary.png", url: "https://oldschool.runescape.wiki/images/Morytania_legs_4_detail.png" },
  { id: "svc-dia-west", folder: "diaries_icon", file: "western_diary.png", url: "https://oldschool.runescape.wiki/images/Western_banner_4_detail.png" },
  { id: "svc-dia-kan", folder: "diaries_icon", file: "kandarin_diary.png", url: "https://oldschool.runescape.wiki/images/Kandarin_headgear_4_detail.png" },
  { id: "svc-dia-des", folder: "diaries_icon", file: "desert_diary.png", url: "https://oldschool.runescape.wiki/images/Desert_amulet_4_detail.png" },
  { id: "svc-dia-fal", folder: "diaries_icon", file: "falador_diary.png", url: "https://oldschool.runescape.wiki/images/Falador_shield_4_detail.png" },
  { id: "svc-dia-frem", folder: "diaries_icon", file: "fremennik_diary.png", url: "https://oldschool.runescape.wiki/images/Fremennik_sea_boots_4_detail.png" },
  { id: "svc-dia-kou", folder: "diaries_icon", file: "kourend_diary.png", url: "https://oldschool.runescape.wiki/images/Rada%27s_blessing_4_detail.png" },
  { id: "svc-dia-wild", folder: "diaries_icon", file: "wilderness_diary.png", url: "https://oldschool.runescape.wiki/images/Wilderness_sword_4_detail.png" },
  { id: "svc-dia-kar", folder: "diaries_icon", file: "karamja_diary.png", url: "https://oldschool.runescape.wiki/images/Karamja_gloves_4_detail.png" },

  // Ironman & Gathering
  { id: "svc-iron-1", folder: "ironman_icon", file: "ironman_supply.png", url: "https://oldschool.runescape.wiki/images/Herblore_icon.png" },
  { id: "svc-iron-2", folder: "ironman_icon", file: "birdhouse_farm.png", url: "https://oldschool.runescape.wiki/images/Mahogany_bird_house_detail.png" },
  { id: "svc-iron-3", folder: "ironman_icon", file: "giant_mole.png", url: "https://oldschool.runescape.wiki/images/Mole_skin_detail.png" },
  { id: "svc-iron-4", folder: "ironman_icon", file: "sand_seaweed.png", url: "https://oldschool.runescape.wiki/images/Giant_seaweed_detail.png" },

  // Sailing Offers
  { id: "svc-sail", folder: "sailing_icon", file: "sailing.png", url: "https://oldschool.runescape.wiki/images/Sailing_icon.png" }
];

const baseDir = path.join(__dirname, 'assets', 'services_icon');

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Referer': 'https://oldschool.runescape.wiki/'
      }
    };
    https.get(url, options, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return downloadFile(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed to download ${url}: ${res.statusCode}`));
      }
      const fileStream = fs.createWriteStream(dest);
      res.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close();
        resolve();
      });
    }).on('error', reject);
  });
}

async function main() {
  for (const item of services) {
    const dir = path.join(baseDir, item.folder);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const filePath = path.join(dir, item.file);
    try {
      await downloadFile(item.url, filePath);
      console.log(`Saved: ${item.folder}/${item.file}`);
    } catch (err) {
      console.error(`Error saving ${item.file}:`, err.message);
    }
  }
}

main();