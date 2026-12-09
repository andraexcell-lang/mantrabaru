// Cari lapisan/modal yang menutupi viewport pada halaman Mode Word (live & replika).
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const BASE = 'http://localhost:3000';
const LIVE = 'https://mantrariset.com';

const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });

const periksa = async (page, label) => {
  const hasil = await page.evaluate(() => {
    const keluar = [];
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (r.width < 200 || r.height < 120) continue;
      const cs = getComputedStyle(el);
      const z = parseInt(cs.zIndex) || 0;
      const latar = cs.backgroundColor;
      const opak = cs.opacity;
      const posisi = cs.position;
      const gelap = /rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)/.exec(latar);
      const semi = gelap && gelap[4] !== undefined && parseFloat(gelap[4]) < 0.95 && parseFloat(gelap[4]) > 0.05;
      if ((posisi === 'fixed' || posisi === 'absolute' || z >= 30 || semi) && r.width > 300 && r.height > 200) {
        const teks = (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 120);
        keluar.push({ tag: el.tagName, cls: (el.className || '').toString().slice(0, 90), z, posisi, latar, opak, w: Math.round(r.width), h: Math.round(r.height), x: Math.round(r.x), y: Math.round(r.y), teks });
      }
    }
    return keluar.slice(0, 25);
  });
  console.log(`== ${label} (${hasil.length} kandidat lapisan)`);
  for (const h of hasil) console.log(`   z${h.z} ${h.tag} ${h.posisi} ${h.w}x${h.h}@${h.x},${h.y} bg=${h.latar} op=${h.opak} | ${h.cls} | "${h.teks}"`);
};

// replika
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
await periksa(pr, 'REPLIKA word');

// live
const live = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const pl = await browser.newPage();
await pl.setViewport({ width: 1440, height: 900 });
for (const c of live) {
  const dasar = { name: c.name, value: c.value, secure: true, sameSite: c.sameSite || 'Lax', url: `${LIVE}/` };
  if (!String(c.name).startsWith('__Host-') && !String(c.name).startsWith('__Secure-') && c.domain) dasar.domain = c.domain;
  if (c.httpOnly) dasar.httpOnly = true;
  try { await pl.setCookie(dasar); } catch (e) { console.log('kuki gagal', c.name); }
}
await pl.goto(`${LIVE}/dashboard/member/studio/${ID}/word`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 9000));
await periksa(pl, 'LIVE word');

await pr.close(); await pl.close(); await browser.disconnect();
