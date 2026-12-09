// Banding visual halaman Mode Word: screenshot live & replika (DPR2, 1440x900),
// lalu potong pita yang sama (bilah atas / pita / bilah status) + OCR tiap potongan.
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';

const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const BASE = 'http://localhost:3000';
const LIVE = 'https://mantrariset.com';
const OUT = 'docs/live-capture';

const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });

// ---------- replika ----------
const res = await fetch(`${BASE}/api/auth/signin/credentials`, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', callbackUrl: `${BASE}/dashboard/member` }),
  redirect: 'manual',
});
const kukis = (res.headers.getSetCookie ? res.headers.getSetCookie() : []).map((c) => c.split(';')[0]);
console.log('login replika', res.status, 'kuki', kukis.length);

const pr = await browser.newPage();
await pr.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
for (const c of kukis) {
  const i = c.indexOf('=');
  await pr.setCookie({ name: c.slice(0, i), value: c.slice(i + 1), url: `${BASE}/`, secure: true, httpOnly: true, sameSite: 'Lax' });
}
await pr.goto(`${BASE}/dashboard/member/studio/${ID}/word`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 4000));
await pr.screenshot({ path: `${OUT}/_vs-rep-1440.png` });
console.log('rep shot', pr.url());

// ---------- live ----------
const live = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const pl = await browser.newPage();
await pl.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
for (const c of live) {
  const dasar = { name: c.name, value: c.value, secure: true, sameSite: c.sameSite || 'Lax' };
  if (String(c.name).startsWith('__Host-') || String(c.name).startsWith('__Secure-')) {
    Object.assign(dasar, { url: `${LIVE}/` });
  } else {
    Object.assign(dasar, { url: `${LIVE}/` });
    if (c.domain) dasar.domain = c.domain;
    if (c.httpOnly) dasar.httpOnly = true;
  }
  try { await pl.setCookie(dasar); } catch (e) { console.log('kuki gagal', c.name, e.message); }
}
await pl.goto(`${LIVE}/dashboard/member/studio/${ID}/word`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 9000));
await pl.screenshot({ path: `${OUT}/_vs-live-1440.png` });
const teksLive = await pl.evaluate(() => (document.querySelector('main') || document.body).innerText.slice(0, 3000));
fs.writeFileSync(`${OUT}/_vs-live-teks.txt`, teksLive);
console.log('live shot', pl.url(), '| panjang teks', teksLive.length);

// ---------- potong pita identik ----------
const REGIO = [
  ['topbar', 0, 0, 1440, 44],
  ['pita1', 0, 44, 1440, 46],
  ['pita2', 0, 90, 1440, 46],
  ['statusbar', 0, 856, 1440, 44],
];
for (const [nama, left, top, w, h] of REGIO) {
  for (const sisi of ['live', 'rep']) {
    const src = `${OUT}/_vs-${sisi}-1440.png`;
    const out = `${OUT}/_vs-${sisi}-${nama}.png`;
    await sharp(src).extract({ left: left * 2, top: top * 2, width: w * 2, height: h * 2 }).png().toFile(out);
  }
}
console.log('potong selesai');
await pr.close();
await pl.close();
await browser.disconnect();
