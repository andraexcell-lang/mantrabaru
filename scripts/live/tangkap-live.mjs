/**
 * tangkap-live.mjs — tangkapan gambar + teks halaman live (mantrariset.com)
 * untuk melengkapi docs/live-capture/<nama>.html.
 *
 * Pakai: node scripts/live/tangkap-live.mjs coba=/coba coba__skripsi=/coba/skripsi …
 * (nama=url; menulis <nama>.png dan <nama>.txt di docs/live-capture)
 */
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const EDGE = process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const LIVE = 'https://mantrariset.com';
const EMAIL = process.env.EMAIL || 'dedibusro5@gmail.com';
const PASS = process.env.PASS || '321penelitianku';
const OUT = path.resolve('docs/live-capture');

const pasangan = process.argv.slice(2).filter((a) => a.includes('=')).map((a) => a.split('='));
if (!pasangan.length) {
  console.log('Pakai: node scripts/live/tangkap-live.mjs coba=/coba panduan=/panduan');
  process.exit(1);
}

fs.mkdirSync(OUT, { recursive: true });
const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: false, // Turnstile lolos di mode headful
  args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1440,2400'],
  defaultViewport: { width: 1440, height: 2400, deviceScaleFactor: 1 },
});

try {
  const page = await browser.newPage();
  await page.goto(LIVE + '/login', { waitUntil: 'networkidle2', timeout: 90000 });
  await page.waitForSelector('#email', { timeout: 30000 });
  await page.type('#email', EMAIL, { delay: 10 });
  await page.type('#password', PASS, { delay: 10 });
  for (let i = 0; i < 40; i++) {
    const t = await page.evaluate(() => {
      const el = document.querySelector('input[name="cf-turnstile-response"]');
      return el ? el.value : '';
    });
    if (t) break;
    await new Promise((r) => setTimeout(r, 1000));
  }
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 60000 }).catch(() => {}),
    page.click('button[type=submit]'),
  ]);
  await new Promise((r) => setTimeout(r, 1500));
  console.log('>> login:', /\/login/i.test(page.url()) ? 'GAGAL' : 'OK');

  for (const [nama, url] of pasangan) {
    await page.goto(LIVE + url, { waitUntil: 'networkidle2', timeout: 90000 });
    await new Promise((r) => setTimeout(r, 700));
    await page.screenshot({ path: path.join(OUT, nama + '.png'), fullPage: true });
    const teks = await page.evaluate(() => document.body.innerText.replace(/\n{3,}/g, '\n\n').trim());
    fs.writeFileSync(path.join(OUT, nama + '.txt'), teks);
    console.log(`${url} -> ${nama}.png (${teks.length} char teks)`);
  }
} finally {
  await browser.close();
}