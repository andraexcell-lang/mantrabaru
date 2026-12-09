import puppeteer from 'puppeteer-core';

const BASE = 'http://localhost:3000';
const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));

const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });
p.on('console', (m) => console.log(`[${m.type()}]`, m.text().slice(0, 300)));
p.on('pageerror', (e) => console.log('[pageerror]', String(e).slice(0, 500)));
p.on('requestfailed', (r) => console.log('[gagal]', r.url().slice(0, 140), r.failure()?.errorText));
p.on('response', (r) => { if (r.url().includes('8080')) console.log('[res]', r.status(), r.url().slice(0, 130)); });

await p.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
await p.evaluate(async () => {
  await fetch('/api/auth/callback/credentials', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  });
});
await p.goto(`${BASE}/dashboard/member/studio/${ID}/word`, { waitUntil: 'networkidle2', timeout: 90000 });
await tidur(8000);

const info = await p.evaluate(() => {
  const s = document.querySelector('script[data-oo-api]');
  const w = document.getElementById('mw-editor');
  return {
    alamat: location.href,
    skrip: s ? s.src : null,
    docsapi: typeof window.DocsAPI,
    wadah: !!w,
    wadahAnak: w ? w.innerHTML.slice(0, 200) : null,
    wadahKotak: w ? JSON.stringify(w.getBoundingClientRect()) : null,
    teks: (document.body.innerText || '').slice(0, 400).replace(/\n+/g, ' | '),
  };
});
console.log(JSON.stringify(info, null, 2));
await p.close();
await b.disconnect();
