// Banding teks + screenshot replika: studio 09dbb143 + studio 6f36b7fe + word 09dbb143
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const EMAIL = 'dedibusro5@gmail.com';
const PASS = '321penelitianku';
const OUT = 'docs/live-capture';

const TARGET = [
  ['studio09', `http://localhost:3000/dashboard/member/studio/09dbb143-751e-4d62-a514-618c1f349816`],
  ['studio6f', `http://localhost:3000/dashboard/member/studio/6f36b7fe-3156-45da-8907-df845d161421`],
  ['word09', `http://localhost:3000/dashboard/member/studio/09dbb143-751e-4d62-a514-618c1f349816/word`],
];

const tidur = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
const pages = await browser.pages();
const page = pages.find((p) => !p.url().startsWith('devtools://')) || pages[0];

// bersihkan cookie lama supaya login sebagai u-dedi (bukan sisa admin)
const lama = await browser.cookies();
for (const c of lama) await browser.deleteCookie(c).catch(() => {});

await page.setViewport({ width: 1600, height: 1000 });
await page.goto('http://localhost:3000/login', { waitUntil: 'domcontentloaded', timeout: 60000 });
const r = await page.evaluate(async (email, password) => {
  const res = await fetch('/api/auth/signin/credentials', {
    method: 'POST', headers: { 'Content-Type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ email, password, callbackUrl: '/dashboard/member' }),
  });
  return res.status;
}, EMAIL, PASS);
console.log('login:', r);

const potret = async (nama, opsi, tanda) => {
  try {
    await page.bringToFront().catch(() => {});
    await page.screenshot({ path: `${OUT}/replika-${nama}${tanda}.png`, ...opsi });
    return true;
  } catch (e) {
    console.log('GAGAL potret', nama, tanda, '=>', String(e).split('\n')[0]);
    return false;
  }
};

for (const [nama, url] of TARGET) {
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
  await tidur(2500);
  await page.evaluate(() => window.scrollTo(0, 0)).catch(() => {});
  const teks = await page.evaluate(() => document.body.innerText);
  fs.writeFileSync(`${OUT}/replika-${nama}.txt`, teks);
  const ok1 = await potret(nama, {}, '');
  // penuh: coba fullPage, fallback ke captureBeyondViewport manual
  let ok2 = await potret(nama, { fullPage: true }, '-penuh');
  if (!ok2) {
    try {
      await page.bringToFront().catch(() => {});
      const tinggi = await page.evaluate(() => document.documentElement.scrollHeight);
      const buf = await page.screenshot({ captureBeyondViewport: true, clip: { x: 0, y: 0, width: 1600, height: Math.min(tinggi, 20000) } });
      fs.writeFileSync(`${OUT}/replika-${nama}-penuh.png`, buf);
      ok2 = true;
    } catch (e) {
      console.log('GAGAL potret penuh (fallback)', nama, '=>', String(e).split('\n')[0]);
    }
  }
  console.log('OK', nama, teks.length, 'char', '| dasar:', ok1, '| penuh:', ok2);
}
browser.disconnect();
console.log('SELESAI');
