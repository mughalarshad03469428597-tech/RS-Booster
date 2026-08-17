const fs = require('fs');
const path = require('path');
const https = require('https');

const items = [
  { dir: 'ba_icon', file: 'elite_diary.png', urls: ['https://oldschool.runescape.wiki/images/Kandarin_diary_armour_4_detail.png', 'https://oldschool.runescape.wiki/images/Kandarin_headgear_4_detail.png'] },
  { dir: 'ba_icon', file: 'fighter_hat.png', urls: ['https://oldschool.runescape.wiki/images/Fighter_hat_detail.png'] },
  { dir: 'ba_icon', file: 'fighter_torso.png', urls: ['https://oldschool.runescape.wiki/images/Fighter_torso_detail.png'] },
  { dir: 'ba_icon', file: 'penance_gloves.png', urls: ['https://oldschool.runescape.wiki/images/Penance_gloves_detail.png'] },
  { dir: 'ba_icon', file: 'penance_skirt.png', urls: ['https://oldschool.runescape.wiki/images/Penance_skirt_detail.png'] },
  { dir: 'ba_icon', file: 'queen_kill.png', urls: ['https://oldschool.runescape.wiki/images/Penance_ranger_queen.png'] },
  { dir: 'ba_icon', file: 'runner_boots.png', urls: ['https://oldschool.runescape.wiki/images/Runner_boots_detail.png'] },
  { dir: 'bossing_icon', file: 'doom_of_mokhaiotl.png', urls: ['https://oldschool.runescape.wiki/images/Doom_of_Mokhaiotl.png', 'https://oldschool.runescape.wiki/images/Amoxliatl_detail.png'] },
  { dir: 'bossing_icon', file: 'dt2_bosses.png', urls: ['https://oldschool.runescape.wiki/images/Soulreaper_axe_detail.png'] },
  { dir: 'bossing_icon', file: 'god_war_bosses.png', urls: ['https://oldschool.runescape.wiki/images/Bandos_chestplate_detail.png'] },
  { dir: 'bossing_icon', file: 'yama.png', urls: ['https://oldschool.runescape.wiki/images/Scythe_of_vitur_%28uncharged%29_detail.png', 'https://oldschool.runescape.wiki/images/Yama.png'] },
  { dir: 'bundles_icon', file: 'barrows_gloves.png', urls: ['https://oldschool.runescape.wiki/images/Barrows_gloves_detail.png'] },
  { dir: 'bundles_icon', file: 'dragon_slayer_2.png', urls: ['https://oldschool.runescape.wiki/images/Mythical_cape_detail.png'] },
  { dir: 'bundles_icon', file: 'max_melee.png', urls: ['https://oldschool.runescape.wiki/images/Torva_platebody_detail.png', 'https://oldschool.runescape.wiki/images/Bandos_chestplate_detail.png'] },
  { dir: 'bundles_icon', file: 'mithril_gloves.png', urls: ['https://oldschool.runescape.wiki/images/Mithril_gloves_detail.png'] },
  { dir: 'bundles_icon', file: 'quest_cape.png', urls: ['https://oldschool.runescape.wiki/images/Quest_point_cape_detail.png'] },
  { dir: 'bundles_icon', file: 'song_of_the_elves.png', urls: ['https://oldschool.runescape.wiki/images/Prifddinas_signet.png'] },
  { dir: 'ironman_icon', file: 'agility_pyramid.png', urls: ['https://oldschool.runescape.wiki/images/Pharaoh%27s_sceptre_detail.png', 'https://oldschool.runescape.wiki/images/Pyramid_plunder.png'] },
  { dir: 'ironman_icon', file: 'air_orb.png', urls: ['https://oldschool.runescape.wiki/images/Air_orb_detail.png'] },
  { dir: 'ironman_icon', file: 'buying_ores_bars.png', urls: ['https://oldschool.runescape.wiki/images/Gold_bar_detail.png'] },
  { dir: 'minigames_icon', file: 'graceful_outfit.png', urls: ['https://oldschool.runescape.wiki/images/Graceful_top_detail.png'] },
  { dir: 'minigames_icon', file: 'mastering_mixology.png', urls: ['https://oldschool.runescape.wiki/images/Mixing_bowl_detail.png', 'https://oldschool.runescape.wiki/images/Reagent_pouch_detail.png'] },
  { dir: 'minigames_icon', file: 'pyromancer_outfit.png', urls: ['https://oldschool.runescape.wiki/images/Pyromancer_garb_detail.png'] }
];

const baseDir = path.join(__dirname, 'assets', 'services_icon');

function download(url, dest) {
  return new Promise((resolve) => {
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'Referer': 'https://oldschool.runescape.wiki/'
      }
    };
    https.get(url, options, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        res.resume();
        return download(res.headers.location, dest).then(resolve);
      }
      if (res.statusCode !== 200) {
        res.resume();
        return resolve(false);
      }
      const fileStream = fs.createWriteStream(dest);
      res.pipe(fileStream);
      fileStream.on('finish', () => { fileStream.close(); resolve(true); });
      fileStream.on('error', () => resolve(false));
    }).on('error', () => resolve(false));
  });
}

async function run() {
  let ok = 0, fail = 0;
  for (const item of items) {
    const dir = path.join(baseDir, item.dir);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const dest = path.join(dir, item.file);
    let saved = false;
    for (const url of item.urls) {
      saved = await download(url, dest);
      if (saved) break;
    }
    if (saved) { console.log('[OK] ' + item.dir + '/' + item.file); ok++; }
    else { console.log('[FAIL] ' + item.dir + '/' + item.file); fail++; }
  }
  console.log('Done: ' + ok + ' ok, ' + fail + ' failed');
}

run();
