// Ukur elemen tinggi pada halaman replika: pohon blok besar + tinggi total.
import puppeteer from 'puppeteer-core';
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://localhost:3000';
const route = process.argv[2] || '/dashboard/member';
const ambang = Number(process.argv[3] || 120);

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
await page.setCookie(...cookies);
await page.goto(BASE + route, { waitUntil: 'networkidle2', timeout: 90000 });
const hasil = await page.evaluate((ambang) => {
  const baris = [];
  const jalan = (el, d) => {
    const b = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    if (b.height >= ambang && cs.position !== 'fixed') {
      const k = typeof el.className === 'string' ? el.className.replace(/\s+/g, ' ') : '';
      baris.push({ d, h: Math.round(b.height), y: Math.round(b.y + window.scrollY), tag: el.tagName, k: k.slice(0, 95), ov: cs.overflow });
    }
    for (const c of el.children) jalan(c, d + 1);
  };
  jalan(document.body, 0);
  return { total: document.documentElement.scrollHeight, baris: baris.slice(0, 120) };
}, ambang);
console.log('tinggi halaman:', hasil.total);
for (const b of hasil.baris) console.log(`${String(b.d).padStart(2)} y=${String(b.y).padStart(5)} h=${String(b.h).padStart(5)} ov=${(b.ov || '').slice(0, 7).padEnd(7)} ${b.tag.padEnd(5)} ${b.k}`);
await browser.close();