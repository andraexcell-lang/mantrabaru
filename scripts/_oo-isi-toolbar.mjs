// Rincian dalam #toolbar iframe ONLYOFFICE (live): semua anak berrect > 2px.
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
const fr = p.frames().find((f) => f.url().includes('documenteditor'));
const hasil = await fr.evaluate(() => {
  const R = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), bg: s.backgroundColor === 'rgba(0, 0, 0, 0)' ? '-' : s.backgroundColor }; };
  const hasil = [];
  const tb = document.querySelector('#toolbar');
  const jalan = (e, d) => {
    if (d > 4) return;
    for (const a of e.children) {
      const r = a.getBoundingClientRect();
      if (r.width < 3 && r.height < 3) continue;
      hasil.push(`${'  '.repeat(d)}<${a.tagName.toLowerCase()}${a.id ? '#' + a.id : ''} class="${String(a.className).slice(0, 34)}"> ${JSON.stringify(R(a))}`);
      jalan(a, d + 1);
    }
  };
  jalan(tb, 0);
  return { total: hasil.length, hasil: hasil.slice(0, 90) };
});
console.log('total elemen:', hasil.total);
console.log(hasil.hasil.join('\n'));
await p.close();
await browser.disconnect();
