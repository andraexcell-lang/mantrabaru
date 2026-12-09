// Ambil halaman Studio LIVE mantrariset.com (butuh login di profil Edge).
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const URL_LIVE = process.env.URL_LIVE || 'https://mantrariset.com/dashboard/member/studio/09dbb143-751e-4d62-a514-618c1f349816';
const OUT = 'docs/live-capture';
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 1000 });
  const errs = [];
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  page.on('response', (r) => { if (r.status() >= 400) errs.push(`${r.status()} ${r.url()}`); });

  await page.goto(URL_LIVE, { waitUntil: 'networkidle2', timeout: 120000 });
  await new Promise((r) => setTimeout(r, 4000));

  const info = await page.evaluate(() => {
    const t = document.body.innerText || '';
    const login = / masuk|login|kata sandi|password/i.test(t) && !/dashboard/i.test(t);
    return {
      href: location.href,
      judul: document.title,
      mungkinLogin: login,
      panjangTeks: t.length,
      teks: t.slice(0, 3000),
    };
  });

  const html = await page.content();
  fs.writeFileSync(`${OUT}/live-studio-09dbb143.html`, html);
  fs.writeFileSync(`${OUT}/live-studio-09dbb143.txt`, await page.evaluate(() => document.body.innerText || ''));

  await page.screenshot({ path: `${OUT}/live-studio-09dbb143.png`, fullPage: false });
  await page.screenshot({ path: `${OUT}/live-studio-09dbb143-penuh.png`, fullPage: true });

  console.log(JSON.stringify({ ...info, errs: errs.slice(0, 20), panjangHtml: html.length }, null, 2));
} finally { await browser.disconnect(); }
