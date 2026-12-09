// Banding tab "Tampilan" halaman Pengaturan (live & replika): teks panel + tombol tema.
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const LIVE = 'https://mantrariset.com';
const BASE = 'http://localhost:3000';
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });

const lihat = (page) => page.evaluate(() => {
  const b = Array.from(document.querySelectorAll('button')).find((x) => x.textContent.trim() === 'Tampilan');
  if (b) b.click();
  return !!b;
});
const panel = (page) => page.evaluate(() => {
  const semua = Array.from(document.querySelectorAll('div,section'));
  const el = semua.find((d) => /Tema antarmuka/.test(d.textContent) && d.textContent.length < 800);
  const kartu = el || semua.find((d) => /Tampilan|Tema/.test(d.textContent) && d.querySelectorAll('button').length >= 2 && d.textContent.length < 1200);
  return kartu ? kartu.innerText.replace(/\n+/g, ' | ').slice(0, 700) : '(tidak ketemu)';
});

const live = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const pl = await browser.newPage(); await pl.setViewport({ width: 1440, height: 900 });
for (const c of live) { const d = { name: c.name, value: c.value, secure: true, sameSite: c.sameSite || 'Lax', url: `${LIVE}/` }; if (!String(c.name).startsWith('__Host-') && !String(c.name).startsWith('__Secure-') && c.domain) d.domain = c.domain; if (c.httpOnly) d.httpOnly = true; try { await pl.setCookie(d); } catch (e) {} }
await pl.goto(`${LIVE}/dashboard/member/settings`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 8000));
console.log('LIVE klik Tampilan:', await lihat(pl)); await new Promise((r) => setTimeout(r, 700));
console.log('LIVE panel:', await panel(pl));

const res = await fetch(`${BASE}/api/auth/signin/credentials`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', callbackUrl: `${BASE}/dashboard/member` }), redirect: 'manual' });
const kukis = (res.headers.getSetCookie ? res.headers.getSetCookie() : []).map((c) => c.split(';')[0]);
const pr = await browser.newPage(); await pr.setViewport({ width: 1440, height: 900 });
for (const c of kukis) { const i = c.indexOf('='); await pr.setCookie({ name: c.slice(0, i), value: c.slice(i + 1), url: `${BASE}/`, secure: true, httpOnly: true, sameSite: 'Lax' }); }
await pr.goto(`${BASE}/dashboard/member/settings`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 4000));
console.log('REP klik Tampilan:', await lihat(pr)); await new Promise((r) => setTimeout(r, 700));
console.log('REP panel:', await panel(pr));
await pr.close(); await pl.close(); await browser.disconnect();
