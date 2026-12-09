import http from 'node:http';
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const HTML = fs.readFileSync('public/uji-oo-test.html', 'utf8');
const srv = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(HTML);
});
await new Promise((r) => srv.listen(8899, '127.0.0.1', r));
console.log('server uji di http://127.0.0.1:8899');

const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });
const p = await b.newPage();
p.on('console', (m) => { const t = m.text(); if (/token|editor|oo|dokumen/i.test(t)) console.log('  [console]', t.slice(0, 200)); });
p.on('requestfailed', (r) => console.log('  [gagal]', r.url().slice(0, 130), r.failure()?.errorText));
p.on('response', (r) => { if (r.url().includes('docs.mantrariset')) console.log('  [res]', r.status(), r.url().slice(0, 140)); });

await p.goto('http://127.0.0.1:8899/', { waitUntil: 'domcontentloaded', timeout: 45000 });
await new Promise((r) => setTimeout(r, 4000));
console.log('status 4s:', await p.evaluate(() => window.__ooErr));
await new Promise((r) => setTimeout(r, 18000));

const fr = p.frames();
console.log('\nframe (' + fr.length + '):');
for (const f of fr) console.log('  -', JSON.stringify(f.name()).slice(0, 30), '|', f.url().slice(0, 140));

for (const f of fr) {
  if (!/documenteditor|docs\.mantrariset/.test(f.url())) continue;
  try {
    const info = await Promise.race([
      f.evaluate(() => ({ judul: document.title, teks: ((document.body && document.body.innerText) || '').replace(/\s+/g, ' ').slice(0, 1000) })),
      new Promise((_, rej) => setTimeout(() => rej(new Error('timeout evaluate')), 8000))
    ]);
    console.log('\n=== ISI FRAME', f.url().slice(0, 80), '\n', JSON.stringify(info, null, 2));
  } catch (e) { console.log('\n  frame eval gagal:', e.message); }
}
await p.close();
srv.close();
process.exit(0);
