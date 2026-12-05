import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const ORIGIN = 'https://mantrariset.com';
const OUT = path.resolve('docs/live-capture');
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: false, // tampilkan supaya turnstile punya peluang lolos
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1400,1000'],
  defaultViewport: { width: 1400, height: 1000, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36 Edg/158.0.0.0');
page.on('console', m => { const t = m.text(); if (/turnstile|error|challenge/i.test(t)) console.log('  [console]', t.slice(0, 200)); });

console.log('Buka /login ...');
await page.goto(ORIGIN + '/login', { waitUntil: 'networkidle2', timeout: 60000 });
await page.waitForSelector('#email', { timeout: 20000 });
await page.type('#email', 'dedibusro5@gmail.com', { delay: 15 });
await page.type('#password', '321penelitianku', { delay: 15 });

// tunggu token turnstile terisi (maks 25s)
let token = '';
for (let i = 0; i < 25; i++) {
  token = await page.evaluate(() => {
    const el = document.querySelector('input[name="cf-turnstile-response"]');
    return el ? el.value : '';
  });
  if (token) break;
  await new Promise(r => setTimeout(r, 1000));
}
console.log('Turnstile token panjang:', token.length);

await page.screenshot({ path: path.join(OUT, 'debug-login-form.png'), fullPage: true });

console.log('Klik Masuk ...');
await Promise.all([
  page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 30000 }).catch(e => console.log('  nav warn:', e.message)),
  page.click('button[type=submit]'),
]);
await new Promise(r => setTimeout(r, 3000));
console.log('URL akhir:', page.url());
const txt = await page.evaluate(() => document.body.innerText).catch(() => '');
console.log('--- TEKS HALAMAN (400) ---');
console.log(txt.replace(/\s+/g, ' ').slice(0, 400));
const cookies = await page.cookies();
console.log('COOKIES:', cookies.map(c => c.name + '=' + c.value.slice(0, 12)).join(' | '));
await page.screenshot({ path: path.join(OUT, 'debug-login-after.png'), fullPage: true });

await new Promise(r => setTimeout(r, 500));
await browser.close();