// Screenshot halaman replika (untuk banding visual dengan capture live).
// Jalankan: node scripts/live/_shot.mjs <route> <outfile.png> [--penuh]
import puppeteer from 'puppeteer-core';
import path from 'node:path';

const EDGE = process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://localhost:3000';
const route = process.argv[2] || '/';
const out = process.argv[3] || 'shot.png';
const penuh = process.argv.includes('--penuh');

const r = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  redirect: 'manual',
});
const raw = r.headers.getSetCookie ? r.headers.getSetCookie() : [];
const cookies = raw.map((c) => {
  const [pasangan] = c.split(';');
  const i = pasangan.indexOf('=');
  const name = pasangan.slice(0, i);
  const value = pasangan.slice(i + 1);
  return { name, value, url: BASE, secure: /^__Secure-/.test(name) };
});

const headful = process.env.SHOT_HEADFUL === '1';
const [vw, vh] = (process.env.SHOT_VP || '1440x2400').split('x').map(Number);
const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: !headful,
  args: ['--no-sandbox', '--disable-dev-shm-usage', `--window-size=${vw},${vh}`],
  defaultViewport: { width: vw, height: vh, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
await page.setCookie(...cookies);
// matikan modal info update agar tidak menutupi (live: tampil sekali per versi per perangkat)
await page.evaluateOnNewDocument(() => { try { localStorage.setItem('mantra_info_update_seen', '1791392434119'); } catch {} });
const res = await page.goto(BASE + route, { waitUntil: 'networkidle2', timeout: 90000 }).catch(() => {});
if (process.env.SHOT_HIDE_FIXED === '1') {
  await page.addStyleTag({ content: '.fixed.inset-0{display:none !important;}' });
  await page.evaluate(() => new Promise((r) => setTimeout(r, 250)));
}
console.log('status', res && res.status(), '| judul:', await page.title());
if (process.env.SHOT_SCROLL_BAWAH === '1') {
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.evaluate(() => new Promise((r) => setTimeout(r, 250)));
}
await page.screenshot({ path: path.resolve(out), fullPage: penuh });
console.log('tersimpan', out);
await browser.close();