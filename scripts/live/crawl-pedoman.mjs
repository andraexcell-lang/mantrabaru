import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const ORIGIN = 'https://mantrariset.com';
const OUT = path.resolve('docs/live-capture');
const EMAIL = 'dedibusro5@gmail.com';
const PASS = '321penelitianku';

const SLUGS = process.argv.slice(2);
if (!SLUGS.length) { console.log('pakai: node scripts/live/crawl-pedoman.mjs <slug> ...'); process.exit(1); }

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: false,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1440,2400'],
  defaultViewport: { width: 1440, height: 2400, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36 Edg/158.0.0.0');
page.setDefaultTimeout(45000);

console.log('>> Login...');
await page.goto(ORIGIN + '/login', { waitUntil: 'networkidle2', timeout: 60000 }).catch(() => {});
await page.waitForSelector('#email', { timeout: 20000 });
await page.type('#email', EMAIL, { delay: 10 });
await page.type('#password', PASS, { delay: 10 });
for (let i = 0; i < 30; i++) {
  const t = await page.evaluate(() => { const el = document.querySelector('input[name="cf-turnstile-response"]'); return el ? el.value : ''; });
  if (t) { console.log('>> Turnstile OK'); break; }
  await new Promise(r => setTimeout(r, 1000));
}
await Promise.all([
  page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 45000 }).catch(() => {}),
  page.click('button[type=submit]'),
]);
await new Promise(r => setTimeout(r, 2500));
console.log('>> URL setelah login:', page.url());

for (const slug of SLUGS) {
  const p = `/dashboard/member/pedoman-kampus/${slug}`;
  const url = ORIGIN + p;
  const nama = `dashboard__member__pedoman-kampus__${slug}`;
  try {
    const resp = await page.goto(url, { waitUntil: 'networkidle2', timeout: 45000 }).catch(async () => page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }).catch(() => null));
    await new Promise(r => setTimeout(r, 1200));
    const status = resp ? resp.status() : null;
    const html = await page.content();
    fs.writeFileSync(path.join(OUT, nama + '.html'), html);
    await page.screenshot({ path: path.join(OUT, nama + '.png'), fullPage: true }).catch(() => {});
    const txt = await page.evaluate(() => document.body ? document.body.innerText : '').catch(() => '');
    fs.writeFileSync(path.join(OUT, nama + '.txt'), txt);
    console.log('OK', slug, status, html.length);
  } catch (e) {
    console.log('ERR', slug, e.message);
  }
}

await browser.close();
console.log('selesai');
