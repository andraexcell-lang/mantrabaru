// Buka URL editor ONLYOFFICE sebagai halaman TOP-LEVEL (dengan kuki live) agar
// DOM-nya bisa diperiksa langsung: tinggi #header (baris tab) & #toolbar.
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const LIVE = 'https://mantrariset.com';
const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });
const live = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const p = await browser.newPage();
await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
for (const c of live) {
  const dasar = { name: c.name, value: c.value, secure: true, sameSite: c.sameSite || 'Lax', url: `${LIVE}/` };
  if (!(String(c.name).startsWith('__Host-') || String(c.name).startsWith('__Secure-')) && c.domain) dasar.domain = c.domain;
  if (c.httpOnly) dasar.httpOnly = true;
  try { await p.setCookie(dasar); } catch {}
}
// ambil URL iframe dari halaman live
await p.goto(`${LIVE}/dashboard/member/studio/${ID}/word`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 12000));
const src = await p.evaluate(() => { const f = document.querySelector('iframe'); return f ? f.src : null; });
console.log('SRC:', src);
await p.goto(src, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 12000));
const hasil = await p.evaluate(() => {
  const out = { url: location.href, judul: document.title, elemen: [] };
  const ambil = (sel) => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return { sel, x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), bg: s.backgroundColor, bb: s.borderBottom, pos: s.position }; };
  for (const sel of ['#header', '#toolbar', '#toolbar-ls', '#viewport', 'body', '.toolbar', '#toolbar .toolbar', '#id-toolbar', '#box', '#top-toolbar', '#status-bar']) out.elemen.push(ambil(sel));
  out.elemen = out.elemen.filter(Boolean);
  out.semuaId = Array.from(document.querySelectorAll('[id]')).map((e) => e.id).slice(0, 60);
  out.tinggiBody = document.body.clientHeight;
  return out;
});
console.log(JSON.stringify(hasil, null, 1));
await p.screenshot({ path: 'docs/live-capture/_oo-top-level.png' });
await p.close();
await browser.disconnect();
