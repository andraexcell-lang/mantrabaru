import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const ORIGIN = 'https://mantrariset.com';
const OUT = path.resolve('docs/live-capture');
const EMAIL = 'dedibusro5@gmail.com';
const PASS = '321penelitianku';

const HALAMAN = [
  ['beranda', '/dashboard/member'],
  ['proyek', '/dashboard/member/proyek'],
  ['billing', '/dashboard/member/billing'],
  ['asisten', '/dashboard/member/asisten'],
];

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: false,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-blink-features=AutomationControlled'],
  defaultViewport: { width: 1440, height: 2400, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
await page.setUserAgent(
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36 Edg/158.0.0.0',
);
page.setDefaultTimeout(45000);

console.log('>> Login...');
await page.goto(ORIGIN + '/login', { waitUntil: 'networkidle2', timeout: 60000 }).catch(() => {});
await page.waitForSelector('#email', { timeout: 20000 });
await page.type('#email', EMAIL, { delay: 10 });
await page.type('#password', PASS, { delay: 10 });
for (let i = 0; i < 60; i++) {
  const t = await page.evaluate(() => {
    const el = document.querySelector('input[name="cf-turnstile-response"]');
    return el ? el.value : '';
  });
  if (t) { console.log('>> Turnstile OK'); break; }
  await new Promise((r) => setTimeout(r, 1000));
}
await Promise.all([
  page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 45000 }).catch(() => {}),
  page.click('button[type=submit]'),
]);
await new Promise((r) => setTimeout(r, 2500));
console.log('>> URL setelah login:', page.url());

/* Pindah ke viewport HP setelah login (agar Turnstile tak terganggu). */
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });

const simpan = async (nama) => {
  const html = await page.content();
  fs.writeFileSync(path.join(OUT, `mobile__${nama}.html`), html);
  await page.screenshot({ path: path.join(OUT, `mobile__${nama}.png`), fullPage: true }).catch(() => {});
  fs.writeFileSync(path.join(OUT, `mobile__${nama}.txt`), await page.evaluate(() => (document.body ? document.body.innerText : '')).catch(() => ''));
  console.log('OK', nama, html.length);
};

for (const [nama, p] of HALAMAN) {
  await page.goto(ORIGIN + p, { waitUntil: 'networkidle2', timeout: 45000 }).catch(() => {});
  await new Promise((r) => setTimeout(r, 1500));
  await simpan(nama);
}

/* Buka panel notifikasi (beranda) */
await page.goto(ORIGIN + '/dashboard/member', { waitUntil: 'networkidle2', timeout: 45000 }).catch(() => {});
await new Promise((r) => setTimeout(r, 1500));
const tombolNotif = await page.$('button[aria-label="Notifikasi"]');
if (tombolNotif) {
  await tombolNotif.click().catch(() => {});
  await new Promise((r) => setTimeout(r, 1200));
  await simpan('beranda__panel-notifikasi');
} else {
  console.log('!! tombol Notifikasi tidak ditemukan');
}

/* Buka menu akun */
const tombolAkun = await page.$('button[aria-label="Menu akun"]');
if (tombolAkun) {
  await tombolAkun.click().catch(() => {});
  await new Promise((r) => setTimeout(r, 1200));
  await simpan('beranda__menu-akun');
}

await browser.close();
console.log('selesai');
