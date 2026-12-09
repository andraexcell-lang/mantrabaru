// Login via API lalu screenshot halaman Mode Word replika.
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const BASE = 'http://localhost:3000';

// 1) login API
const res = await fetch(`${BASE}/api/auth/signin/credentials`, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', callbackUrl: `${BASE}/dashboard/member` }),
  redirect: 'manual',
});
console.log('login status', res.status);
const setCookies = res.headers.getSetCookie ? res.headers.getSetCookie() : [];
console.log('set-cookie count', setCookies.length);
const kukis = setCookies.map((c) => c.split(';')[0]);
console.log(kukis.map((c) => c.split('=')[0]).join(','));

const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
for (const c of kukis) {
  const i = c.indexOf('=');
  await page.setCookie({ name: c.slice(0, i), value: c.slice(i + 1), url: 'http://localhost:3000/', secure: true, httpOnly: true, sameSite: 'Lax' });
}
await page.goto(`${BASE}/dashboard/member/studio/${ID}/word`, { waitUntil: 'domcontentloaded', timeout: 45000 });
await new Promise((r) => setTimeout(r, 4000));
console.log('word url:', page.url());
const info = await page.evaluate(() => {
  const main = document.querySelector('main') || document.body;
  return {
    teks: main.innerText.slice(0, 2600),
    adaRibbon: !!document.querySelector('[title="Spasi Antar Baris"]'),
    tab: !!Array.from(document.querySelectorAll('button')).find((b) => b.textContent.trim() === 'Halaman Depan'),
    status: (() => { const el = Array.from(document.querySelectorAll('span')).find((s) => /^Halaman \d+ dari \d+$/.test(s.textContent.trim())); return el ? el.textContent.trim() : '-'; })(),
    adaIframe: !!document.querySelector('iframe'),
  };
});
console.log('RIBBON?', info.adaRibbon, '| TAB?', info.tab, '| STATUS:', info.status, '| IFRAME?', info.adaIframe);
fs.writeFileSync('docs/live-capture/_replika-word-baru.txt', info.teks);
fs.writeFileSync('docs/live-capture/_replika-word-dom.html', await page.content());
await page.screenshot({ path: 'docs/live-capture/replika-word-baru-1440.png' });
console.log('shot ok');
await page.close();
await browser.disconnect();
