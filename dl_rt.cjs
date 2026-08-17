const fs = require('fs');
const path = require('path');
const https = require('https');

const dest = path.join(__dirname, 'assets', 'services_icon', 'bossing_icon', 'royal_titans.png');

const urls = [
  'https://oldschool.runescape.wiki/images/Bran.png',
  'https://oldschool.runescape.wiki/images/Eldric_the_Ice_King.png',
  'https://oldschool.runescape.wiki/images/Branda_the_Fire_Queen.png',
  'https://oldschool.runescape.wiki/images/Royal_Titans_artwork.jpg'
];

function download(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      if (res.statusCode === 200) {
        const file = fs.createWriteStream(dest);
        res.pipe(file);
        file.on('finish', () => { file.close(); resolve(url); });
      } else {
        resolve(null);
      }
    }).on('error', () => resolve(null));
  });
}

async function run() {
  for (const url of urls) {
    console.log('Downloading ' + url);
    const result = await download(url);
    if (result) {
      console.log('Success: ' + result);
      break;
    }
  }
}

run();
