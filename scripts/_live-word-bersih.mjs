// Tangkapan LIVE BERSIH: login live, buka halaman word, sembunyikan lapisan
// modal (rgba hitam semi-transparan) & pindahkan kursor ke pojok (hindari tooltip),
// lalu screenshot DPR2 1440x900 + dump rect iframe & daftar elemen di area pita.
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const LIVE = 'https://mantrariset.com';
const OUT = 'docs/live-capture';

const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });
const live = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const pl = await browser.newPage();
await pl.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
for (const c of live) {
  const dasar = { name: c.name, value: c.value, secure: true, sameSite: c.sameSite || 'Lax', url: `${LIVE}/` };
  if (!(String(c.name).startsWith('__Host-') || String(c.name).startsWith('__Secure-')) && c.domain) dasar.domain = c.domain;
  if (c.httpOnly) dasar.httpOnly = true;
  try { await pl.setCookie(dasar); } catch (e) { console.log('kuki gagal', c.name, e.message); }
}
await pl.goto(`${LIVE}/dashboard/member/studio/${ID}/word`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 9000));
await pl.mouse.move(1439, 899);

const info = await pl.evaluate(() => {
  const hasil = { iframe: null, lapisan: [], pita: [] };
  const f = document.querySelector('iframe');
  if (f) { const r = f.getBoundingClientRect(); hasil.iframe = { x: r.x, y: r.y, w: r.width, h: r.height, src: f.src.slice(0, 120) }; }
  // sembunyikan lapisan semi-transparan (modal)
  document.querySelectorAll('div').forEach((d) => {
    const s = getComputedStyle(d);
    if (s.position === 'fixed' && /rgba\(0,\s*0,\s*0/.test(s.backgroundColor)) {
      const r = d.getBoundingClientRect();
      if (r.width > 800 && r.height > 600) { hasil.lapisan.push({ kelas: d.className.slice(0, 60), bg: s.backgroundColor, z: s.zIndex }); d.style.display = 'none'; }
    }
  });
  // elemen pada beberapa titik di area pita (y 45..140)
  for (const y of [45, 55, 65, 75, 85, 95, 105, 115, 125, 135]) {
    const el = document.elementFromPoint(700, y);
    hasil.pita.push({ y, tag: el ? el.tagName : null, klas: el ? String(el.className).slice(0, 50) : null });
  }
  return hasil;
});
console.log(JSON.stringify(info, null, 1));
await pl.screenshot({ path: `${OUT}/_bersih-live-1440.png` });
console.log('shot bersih live ok', pl.url());
await pl.close();
await browser.disconnect();
