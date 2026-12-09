// Tangkap halaman LIVE Mode Word sebagai ground truth (1440x900).
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const LIVE = `https://mantrariset.com/dashboard/member/studio/${ID}/word`;
const cookies = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));

const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36';
await page.setUserAgent(ua);
for (const c of cookies) {
  const base = { name: c.name, value: c.value, path: c.path || '/', secure: !!c.secure, httpOnly: !!c.httpOnly, sameSite: c.sameSite || 'Lax' };
  try {
    if (c.name.startsWith('__Host-')) await page.setCookie({ ...base, url: 'https://mantrariset.com' });
    else if (c.domain) await page.setCookie({ ...base, domain: c.domain });
    else await page.setCookie({ ...base, url: 'https://mantrariset.com' });
  } catch (e) { console.log('cookie fail', c.name, e.message); }
}
console.log('cookies set:', (await page.cookies('https://mantrariset.com')).map((c) => c.name).join(','));

await page.goto(LIVE, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 15000));
console.log('TITLE:', await page.title());
console.log('URL:', page.url());
console.log('FRAMES:', JSON.stringify(page.frames().map((f) => f.url().slice(0, 80)), null, 1));
const txt = await page.evaluate(() => {
  const m = document.querySelector('main') || document.body;
  return m.innerText;
}).catch((e) => 'ERR ' + e.message);
fs.writeFileSync('docs/live-capture/_live-word-innerText.txt', txt);
console.log('innerText len', txt.length);
await page.screenshot({ path: 'docs/live-capture/live-word-now-1440.png', fullPage: false });
console.log('shot ok');
await page.close();
await browser.disconnect();
