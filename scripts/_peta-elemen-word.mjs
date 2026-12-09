// Petakan titik -> elemen (elementFromPoint) di beberapa koordinat pada halaman Mode Word live & replika.
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const BASE = 'http://localhost:3000';
const LIVE = 'https://mantrariset.com';
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });

const TITIK = [
  [30, 400], [100, 400], [200, 400], [300, 400], [420, 400], [500, 400],
  [700, 300], [700, 620], [900, 400], [1050, 400], [1150, 400], [1250, 400],
  [1380, 400], [700, 60], [700, 200], [700, 860], [30, 30], [1380, 30],
];

const petakan = async (page, label) => {
  const hasil = await page.evaluate((titik) => {
    const info = titik.map(([x, y]) => {
      const el = document.elementFromPoint(x, y);
      if (!el) return `${x},${y}: -`;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const rantai = [];
      let n = el;
      for (let i = 0; i < 4 && n; i++) { const c = getComputedStyle(n); rantai.push(`${n.tagName}.${(n.className || '').toString().split(' ').slice(0, 3).join('.')}[bg=${c.backgroundColor}]`); n = n.parentElement; }
      return `${x},${y}: ${r.width.toFixed(0)}x${r.height.toFixed(0)} ${rantai.join(' < ')}`;
    });
    return info;
  }, TITIK);
  console.log(`== ${label}`);
  for (const h of hasil) console.log('   ' + h);
};

const res = await fetch(`${BASE}/api/auth/signin/credentials`, {
  method: 'POST', headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', callbackUrl: `${BASE}/dashboard/member` }), redirect: 'manual',
});
const kukis = (res.headers.getSetCookie ? res.headers.getSetCookie() : []).map((c) => c.split(';')[0]);
const pr = await browser.newPage();
await pr.setViewport({ width: 1440, height: 900 });
for (const c of kukis) { const i = c.indexOf('='); await pr.setCookie({ name: c.slice(0, i), value: c.slice(i + 1), url: `${BASE}/`, secure: true, httpOnly: true, sameSite: 'Lax' }); }
await pr.goto(`${BASE}/dashboard/member/studio/${ID}/word`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 4000));
await petakan(pr, 'REPLIKA');

const live = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const pl = await browser.newPage();
await pl.setViewport({ width: 1440, height: 900 });
for (const c of live) {
  const dasar = { name: c.name, value: c.value, secure: true, sameSite: c.sameSite || 'Lax', url: `${LIVE}/` };
  if (!String(c.name).startsWith('__Host-') && !String(c.name).startsWith('__Secure-') && c.domain) dasar.domain = c.domain;
  if (c.httpOnly) dasar.httpOnly = true;
  try { await pl.setCookie(dasar); } catch (e) {}
}
await pl.goto(`${LIVE}/dashboard/member/studio/${ID}/word`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 9000));
await petakan(pl, 'LIVE');
await pr.close(); await pl.close(); await browser.disconnect();
