import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const services = [
  // Minigames Main Icons
  { id: "svc-ba", folder: "minigames_icon", file: "barbarian_assault.png", url: "https://oldschool.runescape.wiki/images/Fighter_torso_detail.png" },
  { id: "svc-wt", folder: "minigames_icon", file: "wintertodt.png", url: "https://oldschool.runescape.wiki/images/Tome_of_fire_detail.png" },
  { id: "svc-wg", folder: "minigames_icon", file: "warrior_guild.png", url: "https://oldschool.runescape.wiki/images/Dragon_defender_detail.png" },
  { id: "svc-tf", folder: "minigames_icon", file: "tithe_farm.png", url: "https://oldschool.runescape.wiki/images/Farmer%27s_jacket_detail.png" },
  { id: "svc-tp", folder: "minigames_icon", file: "tempoross.png", url: "https://oldschool.runescape.wiki/images/Spirit_angler_top_detail.png" },
  { id: "svc-tt", folder: "minigames_icon", file: "temple_trekking.png", url: "https://oldschool.runescape.wiki/images/Lumberjack_hat_detail.png" },
  { id: "svc-gotr", folder: "minigames_icon", file: "guardians_of_the_rift.png", url: "https://oldschool.runescape.wiki/images/Abyssal_lantern_detail.png" },
  { id: "svc-pc", folder: "minigames_icon", file: "pest_control.png", url: "https://oldschool.runescape.wiki/images/Void_knight_top_detail.png" },
  { id: "svc-ma", folder: "minigames_icon", file: "mage_arena.png", url: "https://oldschool.runescape.wiki/images/Imbued_saradomin_cape_detail.png" },
  { id: "svc-chompy", folder: "minigames_icon", file: "chompy_bird.png", url: "https://oldschool.runescape.wiki/images/Chompy_chick_detail.png" },
  { id: "svc-tb", folder: "minigames_icon", file: "trouble_brewing.png", url: "https://oldschool.runescape.wiki/images/Rum_detail.png" },
  { id: "svc-cw", folder: "minigames_icon", file: "castle_wars.png", url: "https://oldschool.runescape.wiki/images/Castle_wars_ticket_detail.png" },
  { id: "svc-sw", folder: "minigames_icon", file: "soul_wars.png", url: "https://oldschool.runescape.wiki/images/Soul_cape_%28blue%29_detail.png" },
  { id: "svc-barrows", folder: "minigames_icon", file: "barrows.png", url: "https://oldschool.runescape.wiki/images/Dharok%27s_helm_detail.png" },
  { id: "svc-vm", folder: "minigames_icon", file: "volcanic_mine.png", url: "https://oldschool.runescape.wiki/images/Volcanic_mine_teleport_detail.png" },
  { id: "svc-bf", folder: "minigames_icon", file: "blast_furnace.png", url: "https://oldschool.runescape.wiki/images/Ice_gloves_detail.png" },
  { id: "svc-mh", folder: "minigames_icon", file: "mahogany_homes.png", url: "https://oldschool.runescape.wiki/images/Plank_sack_detail.png" },
  { id: "svc-rd", folder: "minigames_icon", file: "rogues_den.png", url: "https://oldschool.runescape.wiki/images/Rogue_top_detail.png" },
  { id: "svc-gr", folder: "minigames_icon", file: "gnome_restaurant.png", url: "https://oldschool.runescape.wiki/images/Mint_cake_detail.png" },
  { id: "svc-lms", folder: "minigames_icon", file: "last_man_standing.png", url: "https://oldschool.runescape.wiki/images/Victor%27s_cape_%281000%29_detail.png" },
  { id: "svc-sm", folder: "minigames_icon", file: "shades_of_mortton.png", url: "https://oldschool.runescape.wiki/images/Amulet_of_the_damned_detail.png" },

  // Minigames Option Specific Icons
  { id: "opt-rune-def", folder: "options_icon", file: "rune_defender.png", url: "https://oldschool.runescape.wiki/images/Rune_defender_detail.png" },
  { id: "opt-drag-def", folder: "options_icon", file: "dragon_defender.png", url: "https://oldschool.runescape.wiki/images/Dragon_defender_detail.png" },
  { id: "opt-wg-tok", folder: "options_icon", file: "wg_tokens.png", url: "https://oldschool.runescape.wiki/images/Warrior_guild_token_detail.png" },
  { id: "opt-farm-outfit", folder: "options_icon", file: "farming_outfit.png", url: "https://oldschool.runescape.wiki/images/Farmer%27s_jacket_detail.png" },
  { id: "opt-seed-box", folder: "options_icon", file: "seed_box.png", url: "https://oldschool.runescape.wiki/images/Seed_box_detail.png" },
  { id: "opt-herb-sack", folder: "options_icon", file: "herb_sack.png", url: "https://oldschool.runescape.wiki/images/Herb_sack_detail.png" },
  { id: "opt-gricollers-can", folder: "options_icon", file: "gricollers_can.png", url: "https://oldschool.runescape.wiki/images/Gricoller%27s_can_detail.png" },
  { id: "opt-harpoon", folder: "options_icon", file: "harpoon.png", url: "https://oldschool.runescape.wiki/images/Harpoon_detail.png" },
  { id: "opt-drag-harpoon", folder: "options_icon", file: "dragon_harpoon.png", url: "https://oldschool.runescape.wiki/images/Dragon_harpoon_detail.png" },
  { id: "opt-inf-harpoon", folder: "options_icon", file: "infernal_harpoon.png", url: "https://oldschool.runescape.wiki/images/Infernal_harpoon_detail.png" },
  { id: "opt-bh-emblem", folder: "options_icon", file: "bh_emblem.png", url: "https://oldschool.runescape.wiki/images/Ancient_emblem_detail.png" },
  { id: "opt-coal-bag", folder: "options_icon", file: "coal_bag.png", url: "https://oldschool.runescape.wiki/images/Coal_bag_detail.png" },
  { id: "opt-ice-gloves", folder: "options_icon", file: "ice_gloves.png", url: "https://oldschool.runescape.wiki/images/Ice_gloves_detail.png" },
  { id: "opt-plank-sack", folder: "options_icon", file: "plank_sack.png", url: "https://oldschool.runescape.wiki/images/Plank_sack_detail.png" },
  { id: "opt-carpenter-outfit", folder: "options_icon", file: "carpenters_outfit.png", url: "https://oldschool.runescape.wiki/images/Carpenter%27s_shirt_detail.png" },
  { id: "opt-amys-saw", folder: "options_icon", file: "amys_saw.png", url: "https://oldschool.runescape.wiki/images/Amy%27s_saw_detail.png" },
  { id: "opt-rogue-outfit", folder: "options_icon", file: "rogue_outfit.png", url: "https://oldschool.runescape.wiki/images/Rogue_top_detail.png" },
  { id: "opt-god-cape", folder: "options_icon", file: "god_cape.png", url: "https://oldschool.runescape.wiki/images/Imbued_saradomin_cape_detail.png" },
  { id: "opt-chompy-chick", folder: "options_icon", file: "chompy_chick.png", url: "https://oldschool.runescape.wiki/images/Chompy_chick_detail.png" },
  { id: "opt-zeal-token", folder: "options_icon", file: "zeal_token.png", url: "https://oldschool.runescape.wiki/images/Soul_cape_%28blue%29_detail.png" },
  { id: "opt-pharaohs-sceptre", folder: "options_icon", file: "pharaohs_sceptre.png", url: "https://oldschool.runescape.wiki/images/Pharaoh%27s_sceptre_detail.png" },
  { id: "opt-prospector-outfit", folder: "options_icon", file: "prospector_outfit.png", url: "https://oldschool.runescape.wiki/images/Prospector_jacket_detail.png" },
  { id: "opt-master-wand", folder: "options_icon", file: "master_wand.png", url: "https://oldschool.runescape.wiki/images/Master_wand_detail.png" },
  { id: "opt-infinity-boots", folder: "options_icon", file: "infinity_boots.png", url: "https://oldschool.runescape.wiki/images/Infinity_boots_detail.png" },
  { id: "opt-infinity-robes", folder: "options_icon", file: "infinity_robes.png", url: "https://oldschool.runescape.wiki/images/Infinity_top_detail.png" },
  { id: "opt-double-mould", folder: "options_icon", file: "double_cannonball_mould.png", url: "https://oldschool.runescape.wiki/images/Double_ammo_mould_detail.png" },
  { id: "opt-colossus-blade", folder: "options_icon", file: "colossus_blade.png", url: "https://oldschool.runescape.wiki/images/Double_ammo_mould_detail.png" },
  { id: "opt-lumberjack-outfit", folder: "options_icon", file: "lumberjack_outfit.png", url: "https://oldschool.runescape.wiki/images/Lumberjack_hat_detail.png" },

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
  { id: "svc-cg-pkg", folder: "corrupted_gauntlet_icon", file: "cg_enhanced_seed.png", url: "https://oldschool.runescape.wiki/images/Enhanced_crystal_weapon_seed_detail.png" },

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
  { id: "svc-sail", folder: "sailing_icon", file: "sailing.png", url: "https://oldschool.runescape.wiki/images/Sailing_icon.png" },

  // Additional Requested Icons
  { id: "svc-wildy-bosses", folder: "bossing_icon", file: "wilderness_bosses.png", url: "https://oldschool.runescape.wiki/images/Voidwaker_detail.png" },
  { id: "svc-gwd-bosses", folder: "bossing_icon", file: "god_wars_bosses.png", url: "https://oldschool.runescape.wiki/images/Bandos_chestplate_detail.png" },
  { id: "svc-dt2", folder: "quests_icon", file: "desert_treasure_2.png", url: "https://oldschool.runescape.wiki/images/Soulreaper_axe_detail.png" },
  { id: "svc-slayer-bosses", folder: "bossing_icon", file: "slayer_bosses.png", url: "https://oldschool.runescape.wiki/images/Primordial_crystal_detail.png" },
  { id: "svc-pvm-bosses", folder: "bossing_icon", file: "pvm_bosses.png", url: "https://oldschool.runescape.wiki/images/Dragon_claws_detail.png" },
  { id: "svc-ds2", folder: "quests_icon", file: "dragon_slayer_2.png", url: "https://oldschool.runescape.wiki/images/Mythical_cape_detail.png" },
  { id: "svc-max-melee-scratch", folder: "account_icon", file: "max_melee_from_scratch.png", url: "https://oldschool.runescape.wiki/images/Torva_platebody_detail.png" },
  { id: "svc-mith-gloves", folder: "options_icon", file: "mithril_gloves.png", url: "https://oldschool.runescape.wiki/images/Mithril_gloves_detail.png" },
  { id: "svc-full-graceful", folder: "options_icon", file: "full_graceful.png", url: "https://oldschool.runescape.wiki/images/Graceful_top_detail.png" },
  { id: "svc-barrows-gloves", folder: "options_icon", file: "barrows_gloves.png", url: "https://oldschool.runescape.wiki/images/Barrows_gloves_detail.png" },
  { id: "svc-master-log", folder: "options_icon", file: "master_log.png", url: "https://oldschool.runescape.wiki/images/Collection_log_detail.png" },
  { id: "svc-mta", folder: "minigames_icon", file: "mage_training_arena.png", url: "https://oldschool.runescape.wiki/images/Master_wand_detail.png" },
  { id: "svc-pyramid-plunder", folder: "minigames_icon", file: "pyramid_plunder.png", url: "https://oldschool.runescape.wiki/images/Pharaoh%27s_sceptre_detail.png" },
  { id: "svc-motherlode-mine", folder: "minigames_icon", file: "motherlode_mine.png", url: "https://oldschool.runescape.wiki/images/Pay-dirt_detail.png" }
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
  console.log(`Starting download for ${services.length} icons...`);
  let successCount = 0;
  let failCount = 0;
  for (const item of services) {
    const dir = path.join(baseDir, item.folder);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const filePath = path.join(dir, item.file);
    try {
      await downloadFile(item.url, filePath);
      console.log(`[SUCCESS] Saved: ${item.folder}/${item.file}`);
      successCount++;
    } catch (err) {
      console.error(`[ERROR] Failed ${item.folder}/${item.file}:`, err.message);
      failCount++;
    }
  }
  console.log(`\nFinished: ${successCount} downloaded successfully, ${failCount} failed.`);
}

main();
