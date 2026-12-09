// Periksa DOM DI DALAM iframe ONLYOFFICE (frame out-of-process) pada halaman live.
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
await new Promise((r) => setTimeout(r, 15000));

const frames = p.frames();
console.log('jumlah frame:', frames.length);
for (const f of frames) console.log(' frame:', f.url().slice(0, 80));
const fr = frames.find((f) => f.url().includes('documenteditor'));
if (!fr) { console.log('iframe editor tidak ditemukan'); await p.close(); await browser.disconnect(); process.exit(0); }

try {
  const hasil = await fr.evaluate(() => {
    const R = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), bg: s.backgroundColor, bb: s.borderBottomWidth + ' ' + s.borderBottomColor, pos: s.position }; };
    const out = { win: { w: innerWidth, h: innerHeight }, elemen: {}, rantaiTab: null, kelasPita: [] };
    for (const sel of ['#toolbar', '#header', '#toolbar-ls', '#viewport', '#viewport-hbox-layout', '.toolbar', '#id_buttonTabs', '#sktoolbar', '.tabs', '#toolbar .tabs']) out.elemen[sel] = R(document.querySelector(sel));
    // cari elemen bertext 'Halaman Depan'
    let t = null;
    for (const e of document.querySelectorAll('*')) { if (e.children.length === 0 && e.textContent.trim() === 'Halaman Depan') { t = e; break; } }
    if (t) { const rantai = []; let e = t; while (e && rantai.length < 8) { rantai.push({ tag: e.tagName, id: e.id, klas: String(e.className).slice(0, 40), rect: R(e) }); e = e.parentElement; } out.rantaiTab = rantai; }
    // anak #toolbar
    const tb = document.querySelector('#toolbar');
    if (tb) out.anakToolbar = Array.from(tb.children).map((e) => ({ id: e.id, klas: String(e.className).slice(0, 40), rect: R(e) }));
    return out;
  });
  console.log(JSON.stringify(hasil, null, 1));
} catch (e) { console.log('GAGAL evaluate iframe:', e.message); }
await p.close();
await browser.disconnect();
