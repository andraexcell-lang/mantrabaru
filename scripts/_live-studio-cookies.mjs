// Pasang cookie live ke browser debug (9222) lalu ambil halaman Studio LIVE.
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const URL_LIVE = process.argv[2] || 'https://mantrariset.com/dashboard/member/studio/09dbb143-751e-4d62-a514-618c1f349816';
const OUT = 'docs/live-capture';
const TAG = process.argv[3] || '09dbb143';
fs.mkdirSync(OUT, { recursive: true });

const cookies = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 1000 });
  const errs = [];
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  page.on('response', (r) => { if (r.status() >= 400) errs.push(`${r.status()} ${r.url().slice(0, 120)}`); });

  await page.setCookie(...cookies);
  await page.goto(URL_LIVE, { waitUntil: 'networkidle2', timeout: 120000 });
  await new Promise((r) => setTimeout(r, 5000));

  const info = await page.evaluate(() => {
    const t = document.body.innerText || '';
    return {
      href: location.href,
      judul: document.title,
      panjang: t.length,
      teks: t.slice(0, 4000),
    };
  });

  const html = await page.content();
  fs.writeFileSync(`${OUT}/live-studio-${TAG}.html`, html);
  fs.writeFileSync(`${OUT}/live-studio-${TAG}.txt`, await page.evaluate(() => document.body.innerText || ''));
  await page.screenshot({ path: `${OUT}/live-studio-${TAG}.png`, fullPage: false });
  try { await page.screenshot({ path: `${OUT}/live-studio-${TAG}-penuh.png`, fullPage: true }); } catch {}

  console.log(JSON.stringify({ href: info.href, judul: info.judul, panjang: info.panjang, errs: errs.slice(0, 15), htmlLen: html.length }, null, 2));
  console.log('---- TEKS AWAL ----');
  console.log(info.teks);
} finally { await browser.disconnect(); }
