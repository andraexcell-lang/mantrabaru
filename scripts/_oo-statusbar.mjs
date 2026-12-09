// Cari bilah status di dalam iframe ONLYOFFICE live (elemen memuat 'Halaman').
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const LIVE = 'https://mantrariset.com';
const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });
const live = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const p = await browser.newPage();
await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
for (const c of live) {
  const d = { name: c.name, value: c.value, secure: true, sameSite: c.sameSite || 'Lax', url: `${LIVE}/` };
  if (!(String(c.name).startsWith('__Host-') || String(c.name).startsWith('__Secure-')) && c.domain) d.domain = c.domain;
  if (c.httpOnly) d.httpOnly = true;
  try { await p.setCookie(d); } catch {}
}
await p.goto(`${LIVE}/dashboard/member/studio/${ID}/word`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 14000));
const fr = p.frames().find((f) => f.url().includes('documenteditor'));
const h = await fr.evaluate(() => {
  const R = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), bg: s.backgroundColor, bt: s.borderTopWidth + ' ' + s.borderTopColor, font: s.fontSize, warna: s.color }; };
  const kandidat = [];
  for (const e of document.querySelectorAll('div,section,footer')) {
    const r = e.getBoundingClientRect();
    if (r.height > 12 && r.height < 40 && r.bottom > innerHeight - 60 && r.width > 800) kandidat.push({ tag: e.tagName, id: e.id, klas: String(e.className).slice(0, 40), rect: R(e), teks: (e.innerText || '').replace(/\n/g, ' | ').slice(0, 90) });
  }
  return { winH: innerHeight, vhbox: R(document.querySelector('#viewport-hbox-layout')), kandidat: kandidat.slice(0, 8) };
});
console.log(JSON.stringify(h, null, 1));
await p.close();
await browser.disconnect();
