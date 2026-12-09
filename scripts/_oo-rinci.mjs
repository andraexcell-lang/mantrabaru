// Periksa rincian dalam #toolbar editor ONLYOFFICE: anak-anak + elemen teks tab.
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
await new Promise((r) => setTimeout(r, 12000));
const src = await p.evaluate(() => document.querySelector('iframe').src);
await p.goto(src, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 14000));
const hasil = await p.evaluate(() => {
  const R = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; };
  const out = { anakToolbar: [], jejakTab: null, judulBar: [] };
  const tb = document.querySelector('#toolbar');
  if (tb) {
    const anak = Array.from(tb.children);
    out.anakToolbar = anak.map((e) => ({ id: e.id, klas: String(e.className).slice(0, 40), rect: R(e), bg: getComputedStyle(e).backgroundColor }));
    // cucu
    out.cucu = [];
    anak.forEach((e) => Array.from(e.children).slice(0, 6).forEach((g) => out.cucu.push({ induk: e.id, id: g.id, klas: String(g.className).slice(0, 30), rect: R(g), bg: getComputedStyle(g).backgroundColor })));
  }
  // jejak elemen bertext 'Halaman Depan'
  const cari = (txt) => { const all = document.querySelectorAll('*'); for (const e of all) { if (e.children.length === 0 && e.textContent.trim() === txt) return e; } return null; };
  const t = cari('Halaman Depan') || cari('Sisipkan');
  if (t) { let e = t; const rantai = []; while (e && e !== document.body && rantai.length < 8) { rantai.push({ tag: e.tagName, id: e.id, klas: String(e.className).slice(0, 40), rect: R(e) }); e = e.parentElement; } out.jejakTab = { teks: t.textContent.trim(), rantai }; }
  return out;
});
console.log(JSON.stringify(hasil, null, 1));
await p.close();
await browser.disconnect();
