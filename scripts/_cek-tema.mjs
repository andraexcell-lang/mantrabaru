// Cek perilaku tema live: nilai localStorage yang disimpan tombol Terang/Gelap + kelas <html>.
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const LIVE = 'https://mantrariset.com';
const BASE = 'http://localhost:3000';
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });

const baca = (page) => page.evaluate(() => ({
  kelasHtml: document.documentElement.className,
  tema: localStorage.getItem('mantra-tema'),
  kunci: Object.keys(localStorage),
  tombol: Array.from(document.querySelectorAll('[role="radiogroup"] [role="radio"]')).map((b) => ({ judul: b.title, dicentang: b.getAttribute('aria-checked') })),
}));

const klik = (page, judul) => page.evaluate((j) => {
  const b = Array.from(document.querySelectorAll(`[role="radiogroup"] [role="radio"]`)).find((x) => x.title === j);
  if (b) b.click();
  return !!b;
}, judul);

// ---------- live ----------
const live = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const pl = await browser.newPage();
await pl.setViewport({ width: 1440, height: 900 });
for (const c of live) {
  const dasar = { name: c.name, value: c.value, secure: true, sameSite: c.sameSite || 'Lax', url: `${LIVE}/` };
  if (!String(c.name).startsWith('__Host-') && !String(c.name).startsWith('__Secure-') && c.domain) dasar.domain = c.domain;
  if (c.httpOnly) dasar.httpOnly = true;
  try { await pl.setCookie(dasar); } catch (e) {}
}
await pl.goto(`${LIVE}/dashboard/member/studio/09dbb143-751e-4d62-a514-618c1f349816/word`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 8000));
console.log('LIVE awal        :', JSON.stringify(await baca(pl)));
console.log('klik Gelap  ?', await klik(pl, 'Gelap'));
await new Promise((r) => setTimeout(r, 600));
console.log('LIVE gelap       :', JSON.stringify(await baca(pl)));
await pl.reload({ waitUntil: 'domcontentloaded' });
await new Promise((r) => setTimeout(r, 4000));
console.log('LIVE gelap+reload:', JSON.stringify(await baca(pl)));
console.log('klik Terang ?', await klik(pl, 'Terang'));
await new Promise((r) => setTimeout(r, 600));
console.log('LIVE terang      :', JSON.stringify(await baca(pl)));
await pl.reload({ waitUntil: 'domcontentloaded' });
await new Promise((r) => setTimeout(r, 4000));
console.log('LIVE terang+reload:', JSON.stringify(await baca(pl)));
// bersihkan agar tak mengubah pilihan user
await pl.evaluate(() => localStorage.removeItem('mantra-tema'));

// ---------- replika ----------
const res = await fetch(`${BASE}/api/auth/signin/credentials`, {
  method: 'POST', headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', callbackUrl: `${BASE}/dashboard/member` }), redirect: 'manual',
});
const kukis = (res.headers.getSetCookie ? res.headers.getSetCookie() : []).map((c) => c.split(';')[0]);
const pr = await browser.newPage();
await pr.setViewport({ width: 1440, height: 900 });
for (const c of kukis) { const i = c.indexOf('='); await pr.setCookie({ name: c.slice(0, i), value: c.slice(i + 1), url: `${BASE}/`, secure: true, httpOnly: true, sameSite: 'Lax' }); }
await pr.goto(`${BASE}/dashboard/member/studio/09dbb143-751e-4d62-a514-618c1f349816/word`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 4000));
console.log('REP awal         :', JSON.stringify(await baca(pr)));
console.log('klik Gelap  ?', await klik(pr, 'Gelap'));
await new Promise((r) => setTimeout(r, 600));
console.log('REP gelap        :', JSON.stringify(await baca(pr)));
await pr.reload({ waitUntil: 'domcontentloaded' });
await new Promise((r) => setTimeout(r, 3000));
console.log('REP gelap+reload :', JSON.stringify(await baca(pr)));
console.log('klik Terang ?', await klik(pr, 'Terang'));
await new Promise((r) => setTimeout(r, 600));
console.log('REP terang       :', JSON.stringify(await baca(pr)));
await pr.evaluate(() => localStorage.removeItem('mantra-tema'));
await pr.close(); await pl.close(); await browser.disconnect();
