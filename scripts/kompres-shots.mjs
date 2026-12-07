// Kompres screenshot PNG -> JPEG (kualitas 60, skala 0.75) memakai Edge headless.
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
const EDGE = process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const DIR = path.resolve('docs/uji-replika-edge/shots');
const b = await puppeteer.launch({ executablePath: EDGE, headless: 'new', args: ['--no-sandbox'], defaultViewport: { width: 1440, height: 960, deviceScaleFactor: 0.75 } });
const page = await b.newPage();
const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.png'));
let sebelum = 0, sesudah = 0;
for (const f of files) {
  const p = path.join(DIR, f);
  const jpg = p.replace(/\.png$/, '.jpg');
  sebelum += fs.statSync(p).size;
  await page.goto('file:///' + p.replace(/\\/g, '/'), { waitUntil: 'load' }).catch(() => {});
  await page.screenshot({ path: jpg, type: 'jpeg', quality: 60, fullPage: true }).catch(() => {});
  sesudah += fs.statSync(jpg).size;
  fs.unlinkSync(p);
  process.stdout.write('.');
}
await b.close();
console.log(`\nSelesai: ${files.length} gambar, ${(sebelum / 1048576).toFixed(2)} MB -> ${(sesudah / 1048576).toFixed(2)} MB`);
