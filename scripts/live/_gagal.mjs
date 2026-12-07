// Catat permintaan yang gagal / non-2xx saat memuat halaman replika (gambar/CSS/JS hilang).
import puppeteer from 'puppeteer-core';
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://localhost:3000';
const route = process.argv[2] || '/dashboard/member';

const r = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  redirect: 'manual',
});
const cookies = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => {
  const [p] = c.split(';'); const i = p.indexOf('=');
  return { name: p.slice(0, i), value: p.slice(i + 1), url: BASE, secure: /^__Secure-/.test(p.slice(0, i)) };
});
const browser = await puppeteer.launch({ executablePath: EDGE, headless: true, args: ['--no-sandbox'], defaultViewport: { width: 1425, height: 2400 } });
const page = await browser.newPage();
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
await page.setCookie(...cookies);
const gagal = [];
const respons = [];
page.on('requestfailed', (q) => gagal.push(`${q.failure()?.errorText} ${q.url()}`));
page.on('response', (res) => { if (res.status() >= 400) respons.push(`${res.status()} ${res.url()}`); });
await page.goto(BASE + route, { waitUntil: 'networkidle2', timeout: 90000 });
const font = await page.evaluate(async () => {
  await document.fonts.ready;
  const cs = getComputedStyle(document.body);
  return { keluarga: cs.fontFamily, inter400: document.fonts.check('16px Inter'), inter700: document.fonts.check('700 16px Inter'), terpakai: [...new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family))] };
});
console.log('font:', JSON.stringify(font));
console.log(`\nrequest gagal (${gagal.length}):`);
for (const g of [...new Set(gagal)]) console.log('  ' + g);
console.log(`\nrespons >=400 (${respons.length}):`);
for (const g of [...new Set(respons)]) console.log('  ' + g);
await browser.close();