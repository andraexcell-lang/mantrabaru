import puppeteer from 'puppeteer-core';
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
const pages = await browser.pages();
const page = pages.find((p) => !p.url().startsWith('devtools://')) || pages[0];
await page.bringToFront().catch(() => {});
await page.setViewport({ width: 1600, height: 1000 });
await page.goto('http://localhost:3000/login', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.evaluate(async () => {
  await fetch('/api/auth/signin/credentials', { method: 'POST', headers: { 'Content-Type': 'application/json', accept: 'application/json' }, body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', callbackUrl: '/dashboard/member' }) });
});
const urls = [
  ['word09', 'http://localhost:3000/dashboard/member/studio/09dbb143-751e-4d62-a514-618c1f349816/word'],
  ['studio09', 'http://localhost:3000/dashboard/member/studio/09dbb143-751e-4d62-a514-618c1f349816'],
];
for (const [nama, url] of urls) {
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 2000));
  const baris = await page.evaluate(() => document.body.innerText.split('\n').map((s) => s.trim()).filter(Boolean));
  const i = baris.findIndex((x) => /^Tersimpan|^Menyimpan|versi \d/.test(x));
  console.log(nama, '=> status:', i >= 0 ? baris.slice(i, i + 2).join(' | ') : '(tidak ada)');
}
await browser.disconnect();
