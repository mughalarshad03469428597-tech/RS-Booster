const fs = require('fs');
const path = require('path');
const https = require('https');

const dest = path.join(__dirname, 'assets', 'services_icon', 'bossing_icon', 'royal_titans.png');

const urls = [
  'https://oldschool.runescape.wiki/images/Royal_Titans.png',
  'https://oldschool.runescape.wiki/images/Royal_Titans_detail.png',
  'https://oldschool.runescape.wiki/images/Amoxliatl.png',
  'https://oldschool.runescape.wiki/images/Amoxliatl_detail.png',
  'https://oldschool.runescape.wiki/images/The_Hueycoatl.png',
  'https://oldschool.runescape.wiki/images/The_Hueycoatl_detail.png',
  'https://oldschool.runescape.wiki/images/Hueycoatl_detail.png',
  'https://oldschool.runescape.wiki/images/Royal_titans_icon.png',
  'https://oldschool.runescape.wiki/images/Royal_Titans_chathead.png'
];

async function tryOne(url) {
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      if (res.statusCode === 200) {
        const fileStream = fs.createWriteStream(dest);
        res.pipe(fileStream);
        fileStream.on('finish', () => { fileStream.close(); resolve(url); });
      } else {
        resolve(null);
      }
    }).on('error', () => resolve(null));
  });
}

async function run() {
  for (const url of urls) {
    console.log('Testing: ' + url);
    const win = await tryOne(url);
    if (win) {
      console.log('WINNER: ' + win);
      return;
    }
  }
}

run();
