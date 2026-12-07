// Cari elemen yang menutupi layar: elemen di titik tertentu + semua elemen position:fixed dan rect-nya.
import puppeteer from 'puppeteer-core';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://localhost:3000';
const route = process.argv[2] || '/dashboard/member';
const hide = process.env.SHOT_HIDE_FIXED === '1';

const r = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  redirect: 'manual',
});
const cookies = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => {
  const [p] = c.split(';'); const i = p.indexOf('=');
  return { name: p.slice(0, i), value: p.slice(i + 1), url: BASE, secure: /^__Secure-/.test(p.slice(0, i)) };
});
const browser = await puppeteer.launch({ executablePath: EDGE, headless: true, args: ['--no-sandbox'], defaultViewport: { width: 1425, height: 2400, deviceScaleFactor: 1 } });
const page = await browser.newPage();
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
await page.setCookie(...cookies);
await page.evaluateOnNewDocument(() => { try { localStorage.setItem('mantra-tema', 'light'); } catch {} });
await page.goto(BASE + route, { waitUntil: 'networkidle2', timeout: 90000 });
if (hide) { await page.addStyleTag({ content: '.fixed.inset-0{display:none !important;}' }); await page.evaluate(() => new Promise((r) => setTimeout(r, 250))); }
const info = await page.evaluate(() => {
  const titik = (x, y) => {
    const el = document.elementFromPoint(x, y);
    if (!el) return null;
    const cs = getComputedStyle(el);
    return { tag: el.tagName, kelas: (typeof el.className === 'string' ? el.className : '').slice(0, 110), bg: cs.backgroundColor, pos: cs.position, z: cs.zIndex, opacity: cs.opacity };
  };
  const fx = [...document.querySelectorAll('body *')].filter((e) => getComputedStyle(e).position === 'fixed');
  return {
    htmlKelas: document.documentElement.className,
    temaLS: (() => { try { return localStorage.getItem('mantra-tema'); } catch { return null; } })(),
    titik700_300: titik(700, 300),
    titik700_1200: titik(700, 1200),
    titik10_3: titik(10, 3),
    totalFixed: fx.length,
    fixed: fx.map((e) => { const b = e.getBoundingClientRect(); const cs = getComputedStyle(e); return { kelas: (typeof e.className === 'string' ? e.className : '').slice(0, 80), rect: [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)], z: cs.zIndex, bg: cs.backgroundColor, display: cs.display }; }),
  };
});
console.log(JSON.stringify(info, null, 1));
await browser.close();
