import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const LIVE = `https://mantrariset.com/dashboard/member/studio/${ID}/word`;
const cookies = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
for (const c of cookies) {
  const base = { name: c.name, value: c.value, path: c.path || '/', secure: !!c.secure, httpOnly: !!c.httpOnly, sameSite: c.sameSite || 'Lax' };
  try {
    if (c.name.startsWith('__Host-')) await page.setCookie({ ...base, url: 'https://mantrariset.com' });
    else if (c.domain) await page.setCookie({ ...base, domain: c.domain });
    else await page.setCookie({ ...base, url: 'https://mantrariset.com' });
  } catch {}
}
await page.goto(LIVE, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 12000));
const html = await page.content();
fs.writeFileSync('docs/live-capture/live-word-dom.html', html);
console.log('content len', html.length);
// ekstrak <main> ... </main>
const i = html.indexOf('<main'), j = html.indexOf('</main>');
const main = i >= 0 ? html.slice(i, j + 7) : '(no main)';
fs.writeFileSync('docs/live-capture/live-word-main.html', main);
console.log('main len', main.length);
console.log(main.replace(/\s+/g, ' ').slice(0, 3000));
await page.close();
await browser.disconnect();
