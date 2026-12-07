// Render berkas capture live (HTML) memakai CSS live yang sudah diunduh,
// lalu ukur tinggi halaman + pohon blok besar. Tujuannya: layout live yang sebenarnya.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const FILE = process.argv[2];
const ambang = Number(process.argv[3] || 700);
const html = fs.readFileSync(FILE, 'utf8');

const server = http.createServer((req, res) => {
  const u = req.url.split('?')[0];
  const cocok = (p) => {
    if (u === '/') return { t: 'text/html', b: Buffer.from(html) };
    if (u.startsWith('/_next/static/css/')) {
      const f = 'scripts/live/_css/' + u.slice('/_next/static/css/'.length);
      if (fs.existsSync(f)) return { t: 'text/css', b: fs.readFileSync(f) };
    }
    if (u.startsWith('/_next/static/media/')) {
      const f = 'public/fonts/' + u.slice('/_next/static/media/'.length);
      if (fs.existsSync(f)) return { t: 'font/woff2', b: fs.readFileSync(f) };
    }
    const lokal = 'public' + u;
    if (fs.existsSync(lokal) && fs.statSync(lokal).isFile()) return { t: '', b: fs.readFileSync(lokal) };
    return null;
  };
  const h = cocok();
  if (!h) { res.writeHead(404); res.end(''); return; }
  res.writeHead(200, { 'Content-Type': h.t || 'application/octet-stream' });
  res.end(h.b);
});
await new Promise((r) => server.listen(3999, r));

const browser = await puppeteer.launch({ executablePath: EDGE, headless: true, args: ['--no-sandbox'], defaultViewport: { width: 1425, height: 2400 } });
const page = await browser.newPage();
await page.goto('http://localhost:3999/', { waitUntil: 'networkidle2', timeout: 60000 });
await page.evaluate(() => new Promise((r) => setTimeout(r, 800)));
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
console.log('tinggi halaman LIVE:', hasil.total);
for (const b of hasil.baris) console.log(`${String(b.d).padStart(2)} y=${String(b.y).padStart(5)} h=${String(b.h).padStart(5)} ov=${(b.ov || '').slice(0, 7).padEnd(7)} ${b.tag.padEnd(5)} ${b.k}`);
await browser.close();
server.close();
