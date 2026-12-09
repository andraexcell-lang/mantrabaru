// Ambil markup modal "Pemeliharaan Selesai" (live & replika) lalu bandingkan kelas/teksnya.
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const BASE = 'http://localhost:3000';
const LIVE = 'https://mantrariset.com';
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });

const ambil = async (page) => page.evaluate(() => {
  const el = document.querySelector('div.fixed.inset-0.z-\\[60\\], div[class*="z-[60]"]');
  if (!el) return { ada: false };
  const kartu = el.firstElementChild;
  const kelas = (n) => Array.from(n.querySelectorAll('*')).map((x) => x.tagName + '.' + (x.className || '').toString().trim());
  return {
    ada: true,
    html: el.outerHTML.slice(0, 4000),
    kelasKartu: kartu ? (kartu.className || '').toString() : null,
    teks: el.innerText,
    cacahElemen: el.querySelectorAll('*').length,
    cacahKelas: kelas(el).length,
  };
});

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
const rep = await ambil(pr);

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
const liv = await ambil(pl);

fs.writeFileSync('docs/live-capture/_modal-live.html', liv.html || '');
fs.writeFileSync('docs/live-capture/_modal-rep.html', rep.html || '');
console.log('LIVE  ada:', liv.ada, '| elemen:', liv.cacahElemen, '| kartu:', liv.kelasKartu);
console.log('   teks:', (liv.teks || '').replace(/\s+/g, ' ').slice(0, 300));
console.log('REP   ada:', rep.ada, '| elemen:', rep.cacahElemen, '| kartu:', rep.kelasKartu);
console.log('   teks:', (rep.teks || '').replace(/\s+/g, ' ').slice(0, 300));
await pr.close(); await pl.close(); await browser.disconnect();
