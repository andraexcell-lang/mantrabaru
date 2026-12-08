// PROBE: periksa form proyek-baru (overlay, tombol, textarea) tanpa klik
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://localhost:3000';
const browser = await puppeteer.launch({ executablePath: EDGE, headless: 'new', protocolTimeout: 300000, args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 960 });
await page.evaluateOnNewDocument(() => { try { localStorage.setItem('mantra_info_update_seen', '1'); } catch {} });
await page.goto(BASE + '/login', { waitUntil: 'domcontentloaded' });
await page.evaluate(async () => {
  await fetch('/api/auth/callback/credentials', { method: 'POST', headers: { 'Content-Type': 'application/json' }, redirect: 'manual', body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }) });
});
await page.goto(BASE + '/dashboard/member/proyek-baru', { waitUntil: 'domcontentloaded' });
await new Promise((r) => setTimeout(r, 2500));
const info = await page.evaluate(() => {
  const t = document.querySelector('#judul');
  const r = t ? t.getBoundingClientRect() : null;
  const cx = r ? Math.round(r.x + r.width / 2) : 0;
  const cy = r ? Math.round(r.y + r.height / 2) : 0;
  const el = document.elementFromPoint(cx, cy);
  const desc = (n) => n ? n.tagName.toLowerCase() + '.' + (n.className || '').toString().slice(0, 80) + ' | ' + (n.innerText || '').slice(0, 40) : 'null';
  const buttons = [...document.querySelectorAll('button,[role="button"]')].map((b) => ({ t: (b.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 40), type: b.type, dis: b.disabled }));
  const radios = [...document.querySelectorAll('[role="radiogroup"]')].map((g) => ({ lab: g.getAttribute('aria-label'), opsi: [...g.querySelectorAll('[role="radio"],button,input')].map((x) => (x.innerText || x.value || '').trim().slice(0, 30)) }));
  const fixed = [...document.querySelectorAll('body *')].filter((n) => { const s = getComputedStyle(n); return (s.position === 'fixed' || s.position === 'sticky') && n.getBoundingClientRect().height > 40; }).map((n) => desc(n)).slice(0, 10);
  return { judulRect: r && { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }, titik: { cx, cy }, covered: desc(el), buttons, radios, fixed };
});
console.log(JSON.stringify(info, null, 1));
fs.writeFileSync('docs/live-capture/buat-medan/probe.json', JSON.stringify(info, null, 1));
await browser.close();