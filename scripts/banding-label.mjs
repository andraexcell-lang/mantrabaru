// BANDING LABEL STATIS (tanpa klik): daftar berurutan tombol/tautan di LIVE vs REPLIKA.
// Bersih dari artefak urutan klik. Keluaran: docs/banding-klik/label.md + label.json
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const LIVE = 'https://mantrariset.com';
const BASE = 'http://localhost:3000';
const OUT = path.resolve('docs/banding-klik');
fs.mkdirSync(OUT, { recursive: true });
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));

const hitam = [...fs.readFileSync(path.resolve('docs/uji-live-edge/README.md'), 'utf8').matchAll(/^\| `(\/dashboard[^`]+)` \|/gm)].map((m) => m[1]);
const RUTE = process.argv.slice(2).filter((a) => a.startsWith('/'));
const DAFTAR = RUTE.length ? RUTE : hitam;

const cookies = JSON.parse(fs.readFileSync(path.resolve('.data/live-cookies.json'), 'utf8'));
const repLogin = await fetch(BASE + '/api/auth/callback/credentials', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }), redirect: 'manual' });
const repCookie = (repLogin.headers.getSetCookie ? repLogin.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
console.log('login replika:', repLogin.status, '| cookie:', !!repCookie);

const browser = await puppeteer.launch({ executablePath: EDGE, headless: 'new', protocolTimeout: 600000, args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--lang=id-ID'], defaultViewport: { width: 1440, height: 960 } });

const EKSTRAK = () => {
  const bersih = (s) => (s || '').replace(/\s+/g, ' ').trim();
  const out = [];
  for (const el of document.querySelectorAll('button, a[href], [role="button"], [role="menuitem"], select, summary, [role="tab"]')) {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    if (el.closest('section[aria-label="Notifications alt+T"]')) continue;
    const teks = bersih(el.getAttribute('aria-label') || el.getAttribute('title') || el.innerText || el.textContent).slice(0, 80);
    const href = el.getAttribute('href') || '';
    if (!teks && !href) continue;
    out.push(`${el.tagName.toLowerCase()}|${teks}|${href.startsWith('http') && !href.includes('mantrariset.com') ? '(luar)' : href}`);
  }
  return out;
};

const data = {};
// live
const page = await browser.newPage();
await page.setCookie(...cookies);
for (const r of DAFTAR) {
  await page.goto(LIVE + r, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {});
  await tidur(2200);
  const judul = await page.evaluate(() => document.title);
  const els = await page.evaluate(EKSTRAK);
  data[r] = { live: { judul, els } };
  process.stdout.write(`L${r}(${els.length}) `);
}
// replika
await page.deleteCookie(...(await page.cookies(LIVE)));
await page.setCookie(...repCookie.split('; ').map((kv) => { const i = kv.indexOf('='); return { name: kv.slice(0, i), value: kv.slice(i + 1), domain: 'localhost', path: '/' }; }));
await page.goto(BASE + '/dashboard/member', { waitUntil: 'domcontentloaded' }).catch(() => {});
for (const r of DAFTAR) {
  await page.goto(BASE + r, { waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {});
  await tidur(1200);
  const judul = await page.evaluate(() => document.title);
  const els = await page.evaluate(EKSTRAK);
  data[r].rep = { judul, els };
  process.stdout.write(`R${r}(${els.length}) `);
}
await browser.close();
fs.writeFileSync(path.join(OUT, 'label.json'), JSON.stringify(data, null, 1));

// laporan
const md = ['# Banding LABEL statis: LIVE vs REPLIKA', '', `Dibuat: ${new Date().toISOString()}`, ''];
let nLiveOnly = 0, nRepOnly = 0, nJudul = 0;
const ring = [];
for (const r of Object.keys(data)) {
  const L = data[r].live, Rp = data[r].rep;
  if (!Rp) continue;
  const setL = new Set(L.els), setR = new Set(Rp.els);
  const hanyaL = [...setL].filter((x) => !setR.has(x));
  const hanyaR = [...setR].filter((x) => !setL.has(x));
  nLiveOnly += hanyaL.length; nRepOnly += hanyaR.length;
  const jBeda = L.judul !== Rp.judul; if (jBeda) nJudul++;
  ring.push([r, L.els.length, Rp.els.length, hanyaL.length, hanyaR.length, jBeda ? 'YA' : '']);
  if (!hanyaL.length && !hanyaR.length && !jBeda) continue;
  md.push(`## ${r}`, '');
  if (jBeda) md.push(`- **Judul beda:** live \`${L.judul}\` · replika \`${Rp.judul}\``);
  if (hanyaL.length) { md.push('', `### Hanya di LIVE (${hanyaL.length})`, ''); for (const x of hanyaL) md.push(`- \`${x.replace(/\|/g, ' | ')}\``); }
  if (hanyaR.length) { md.push('', `### Hanya di REPLIKA (${hanyaR.length})`, ''); for (const x of hanyaR) md.push(`- \`${x.replace(/\|/g, ' | ')}\``); }
  md.push('');
}
const head = ['## Tabel ringkas', '', '| Halaman | elemen live | elemen replika | hanya live | hanya replika | judul beda |', '|---|---|---|---|---|---|', ...ring.map((x) => '| `' + x[0] + '` | ' + x.slice(1).join(' | ') + ' |'), ''];
fs.writeFileSync(path.join(OUT, 'label.md'), md.slice(0, 4).concat([`Total: hanya-live **${nLiveOnly}** · hanya-replika **${nRepOnly}** · judul beda **${nJudul}**`, '']).concat(head).concat(md.slice(4)).join('\n'));
console.log(`\nSelesai. hanya-live=${nLiveOnly} hanya-replika=${nRepOnly} judul-beda=${nJudul}`);
