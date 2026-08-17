const fs = require('fs');
const path = require('path');
const https = require('https');

const dir = path.join(__dirname, 'assets', 'services_icon', 'minigames_icon');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

function download(url, destName) {
  return new Promise((resolve) => {
    const filePath = path.join(dir, destName);
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' } }, (res) => {
      if (res.statusCode === 200) {
        const file = fs.createWriteStream(filePath);
        res.pipe(file);
        file.on('finish', () => { file.close(); console.log('Downloaded:', destName); resolve(true); });
      } else if (res.statusCode === 301 || res.statusCode === 302) {
        download(res.headers.location, destName).then(resolve);
      } else {
        console.log('Failed:', res.statusCode, url);
        resolve(false);
      }
    }).on('error', (err) => { console.log('Error:', err.message); resolve(false); });
  });
}

async function main() {
  await download('https://oldschool.runescape.wiki/images/Pyromancer_garb.png', 'pyromancer_garb.png');
  await download('https://oldschool.runescape.wiki/images/Pyromancer_garb_detail.png', 'pyromancer_outfit.png');
  await download('https://oldschool.runescape.wiki/images/Tome_of_fire_%28empty%29_detail.png', 'tome_of_fire.png');
  await download('https://oldschool.runescape.wiki/images/Tome_of_fire_detail.png', 'tome_of_fire_full.png');
  await download('https://oldschool.runescape.wiki/images/Phoenix_%28pet%29_detail.png', 'phoenix_pet.png');
  await download('https://oldschool.runescape.wiki/images/Phoenix_%28pet%29.png', 'phoenix.png');
}

main();
