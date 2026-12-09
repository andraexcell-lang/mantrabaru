// Daftar tombol tab + teks panel setelah menekan tab "Tampilan" (live & replika).
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const LIVE = 'https://mantrariset.com';
const BASE = 'http://localhost:3000';
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });

const jalankan = async (page, label) => {
  const tombol = await page.evaluate(() => Array.from(document.querySelectorAll('button')).map((b) => b.textContent.trim()).filter((t) => t.length > 1 && t.length < 30).slice(0, 40));
  console.log(`== ${label} tombol:`, JSON.stringify(tombol));
  const diklik = await page.evaluate(() => {
    const b = Array.from(document.querySelectorAll('button')).find((x) => x.textContent.trim() === 'Tampilan');
    if (b) b.click();
    return !!b;
  });
  console.log(`   klik Tampilan: ${diklik}`);
  await new Promise((r) => setTimeout(r, 800));
  const teks = await page.evaluate(() => {
    const kartu = Array.from(document.querySelectorAll('div')).filter((d) => d.querySelectorAll('button').length >= 2 && d.textContent.trim().length > 40).sort((a, b) => a.textContent.length - b.textContent.length)[0];
    return (kartu ? kartu.innerText : '(kosong)').replace(/\n+/g, ' | ').slice(0, 600);
  });
  console.log(`   panel terpilih: ${teks}`);
};

const live = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const pl = await browser.newPage(); await pl.setViewport({ width: 1440, height: 900 });
for (const c of live) { const d = { name: c.name, value: c.value, secure: true, sameSite: c.sameSite || 'Lax', url: `${LIVE}/` }; if (!String(c.name).startsWith('__Host-') && !String(c.name).startsWith('__Secure-') && c.domain) d.domain = c.domain; if (c.httpOnly) d.httpOnly = true; try { await pl.setCookie(d); } catch (e) {} }
await pl.goto(`${LIVE}/dashboard/member/settings`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 8000));
await jalankan(pl, 'LIVE settings');

const res = await fetch(`${BASE}/api/auth/signin/credentials`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', callbackUrl: `${BASE}/dashboard/member` }), redirect: 'manual' });
const kukis = (res.headers.getSetCookie ? res.headers.getSetCookie() : []).map((c) => c.split(';')[0]);
const pr = await browser.newPage(); await pr.setViewport({ width: 1440, height: 900 });
for (const c of kukis) { const i = c.indexOf('='); await pr.setCookie({ name: c.slice(0, i), value: c.slice(i + 1), url: `${BASE}/`, secure: true, httpOnly: true, sameSite: 'Lax' }); }
await pr.goto(`${BASE}/dashboard/member/settings`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 4000));
await jalankan(pr, 'REPLIKA settings');
await pr.close(); await pl.close(); await browser.disconnect();
