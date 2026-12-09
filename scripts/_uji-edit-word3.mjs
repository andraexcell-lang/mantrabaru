// Diagnostik simpan: sisipkan penanda unik, blur, pantau POST server action & status, cek DB.
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const BASE = 'http://localhost:3000';
const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const MARK = 'ZZTEST' + Date.now().toString().slice(-6);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const r0 = await fetch(BASE + '/api/auth/callback/credentials', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }), redirect: 'manual' });
const cookieStr = (r0.headers.getSetCookie ? r0.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });
const p = await browser.newPage();
await p.setViewport({ width: 1440, height: 900 });
for (const pair of cookieStr.split('; ')) { const i = pair.indexOf('='); if (i < 0) continue; await p.setCookie({ name: pair.slice(0, i), value: pair.slice(i + 1), url: BASE + '/', secure: pair.startsWith('__Secure-'), httpOnly: true, sameSite: 'Lax' }).catch(() => {}); }

const posts = [];
p.on('request', (req) => { if (req.method() === 'POST') posts.push({ url: req.url().slice(0, 80), action: !!req.headers()['next-action'] }); });
p.on('response', async (res) => { const rq = res.request(); if (rq.method() === 'POST') console.log('  POST', res.status(), rq.url().slice(0, 70)); });
p.on('console', (m) => { if (m.type() === 'error') console.log('  console.error:', m.text().slice(0, 120)); });
p.on('pageerror', (e) => console.log('  pageerror:', String(e).slice(0, 120)));

await p.goto(`${BASE}/dashboard/member/studio/${ID}/word`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await p.waitForSelector('.naskah-a4[contenteditable="true"]', { timeout: 60000 }).catch(() => {});
await sleep(2500);

const before = await p.evaluate(() => document.querySelectorAll('.naskah-a4[contenteditable="true"]').length);
console.log('editable:', before, '| MARK:', MARK);

const uji = await p.evaluate((MARK) => {
  const el = [...document.querySelectorAll('.naskah-a4[contenteditable="true"]')].find((e) => e.textContent.trim().length > 40);
  if (!el) return { err: 'tak ada' };
  el.focus();
  el.innerHTML = el.innerHTML + '<p>' + MARK + '</p>';
  el.blur();
  el.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
  return { ok: true, panjang: el.innerHTML.length };
}, MARK);
console.log('edit+blur:', JSON.stringify(uji));

await sleep(5000);
const statusText = await p.evaluate(() => document.body.innerText.match(/Tersimpan|Gagal menyimpan|Menyimpan/)?.[0] || '(tak terlihat)');
console.log('status terlihat di halaman:', statusText);
console.log('POST tertangkap:', posts.length, JSON.stringify(posts.slice(0, 4)));

const d = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const pr = d.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
let ketemu = 'TIDAK ADA';
if (pr) {
  for (const b of pr.bab) for (const s of b.sub) if ((s.konten || '').includes(MARK)) ketemu = `bab ${b.nomor} sub ${s.id}`;
  for (const h of pr.depan?.halaman || []) if ((h.konten || '').includes(MARK)) ketemu = `depan ${h.id}`;
}
console.log('penanda di DB proyek 6f36b7fe:', ketemu);

await p.close(); await browser.disconnect();