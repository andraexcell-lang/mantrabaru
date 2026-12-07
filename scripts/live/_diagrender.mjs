// Diagnosa render di browser: kelas <html>, warna latar, keberadaan gate, posisi elemen penting.
import puppeteer from 'puppeteer-core';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://localhost:3000';
const route = process.argv[2] || '/dashboard/member';

const r = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  redirect: 'manual',
});
const cookies = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => {
  const [p] = c.split(';'); const i = p.indexOf('=');
  const name = p.slice(0, i); return { name, value: p.slice(i + 1), url: BASE, secure: /^__Secure-/.test(name) };
});

const browser = await puppeteer.launch({ executablePath: EDGE, headless: true, args: ['--no-sandbox'], defaultViewport: { width: 1440, height: 2400 } });
const page = await browser.newPage();
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
await page.setCookie(...cookies);
await page.evaluateOnNewDocument(() => { try { localStorage.setItem('mantra-tema', 'light'); localStorage.setItem('mantra_info_update_seen', '2026-12-05-pemeliharaan'); } catch {} });
await page.goto(BASE + route, { waitUntil: 'networkidle2', timeout: 90000 });
const info = await page.evaluate(() => {
  const gate = document.querySelector('.fixed.inset-0.z-\\[60\\].flex.items-center.justify-center');
  const semua60 = [...document.querySelectorAll('div')].filter((d) => d.className && typeof d.className === 'string' && d.className.includes('z-[60]'));
  const rect = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)]; };
  return {
    htmlKelas: document.documentElement.className,
    bodyBg: getComputedStyle(document.body).backgroundColor,
    jumlahZ60: semua60.length,
    z60: semua60.map((d) => ({ kelas: d.className.slice(0, 90), rect: rect(d) })),
    tinggiHalaman: document.documentElement.scrollHeight,
    teksGate: gate ? gate.innerText.replace(/\s+/g, ' ').slice(0, 160) : null,
  };
});
console.log(JSON.stringify(info, null, 1));
await browser.close();