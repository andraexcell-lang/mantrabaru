// Ambil halaman MODE WORD live + cari tombol unduh docx.
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const ID = process.argv[2] || '09dbb143-751e-4d62-a514-618c1f349816';
const URL_WORD = `https://mantrariset.com/dashboard/member/studio/${ID}/word`;
const OUT = 'docs/live-capture';
const cookies = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 1000 });
  await page.setCookie(...cookies);
  const reqs = [];
  page.on('request', (r) => { if (/api\//.test(r.url())) reqs.push(r.method() + ' ' + r.url()); });
  await page.goto(URL_WORD, { waitUntil: 'networkidle2', timeout: 120000 });
  await new Promise((r) => setTimeout(r, 6000));

  const info = await page.evaluate(() => {
    const tombol = [...document.querySelectorAll('button,a')].map((b) => ({ t: (b.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 40), href: b.getAttribute('href') || '', tag: b.tagName })).filter((x) => /word|unduh|download|docx|pdf|cetak|print/i.test(x.t + ' ' + x.href));
    return { href: location.href, judul: document.title, teks: (document.body.innerText || '').slice(0, 2500), tombol };
  });
  const html = await page.content();
  fs.writeFileSync(`${OUT}/live-word-${ID}.html`, html);
  fs.writeFileSync(`${OUT}/live-word-${ID}.txt`, await page.evaluate(() => document.body.innerText || ''));
  await page.screenshot({ path: `${OUT}/live-word-${ID}.png`, fullPage: false });
  try { await page.screenshot({ path: `${OUT}/live-word-${ID}-penuh.png`, fullPage: true }); } catch {}
  console.log(JSON.stringify({ ...info, reqs: reqs.slice(0, 20), htmlLen: html.length }, null, 2));
} finally { await browser.disconnect(); }
