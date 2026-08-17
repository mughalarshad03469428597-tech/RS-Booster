const fs = require('fs');
const path = require('path');
const https = require('https');

const list = [
  { name: 'rt_bran.png', url: 'https://oldschool.runescape.wiki/images/Bran.png' },
  { name: 'rt_eldric.png', url: 'https://oldschool.runescape.wiki/images/Eldric_the_Ice_King.png' },
  { name: 'rt_branda.png', url: 'https://oldschool.runescape.wiki/images/Branda_the_Fire_Queen.png' },
  { name: 'rt_artwork.jpg', url: 'https://oldschool.runescape.wiki/images/Royal_Titans_artwork.jpg' },
  { name: 'rt_fight.png', url: 'https://oldschool.runescape.wiki/images/Fighting_Royal_Titans.png' },
  { name: 'rt_fire_elem.png', url: 'https://oldschool.runescape.wiki/images/Fire_elemental_(Royal_Titans).png' },
  { name: 'rt_ice_elem.png', url: 'https://oldschool.runescape.wiki/images/Ice_elemental_(Royal_Titans).png' }
];

async function run() {
  for (const item of list) {
    const dest = path.join(__dirname, 'assets', 'services_icon', 'bossing_icon', item.name);
    await new Promise((resolve) => {
      https.get(item.url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
        if (res.statusCode === 200) {
          const stream = fs.createWriteStream(dest);
          res.pipe(stream);
          stream.on('finish', () => { stream.close(); resolve(); });
        } else {
          resolve();
        }
      });
    });
  }
}

run();
