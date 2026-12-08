import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
const BASE = 'http://localhost:3000';
const OUT = 'docs/live-capture';
fs.mkdirSync(OUT, { recursive: true });
const DAFTAR = [
  { id: '507d9b82-cc64-43b4-bcb0-a263961d9fee', nama: 'studio-kuantitatif.png' },
  { id: 'b11caa84-f3ce-443d-9153-ed3ba0d56de7', nama: 'studio-kualitatif.png' },
];
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
try {
  for (const d of DAFTAR) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 1000 });
    await page.goto(`${BASE}/dashboard/member/studio/${d.id}`, { waitUntil: 'networkidle2', timeout: 90000 });
    await new Promise((r) => setTimeout(r, 2500));
    const info = await page.evaluate(() => {
      const t = document.body.innerText || '';
      const bab = [...document.querySelectorAll('h2')].map((h) => h.innerText.trim()).filter((x) => /^Bab/i.test(x));
      return {
        judul: document.title,
        bab: bab.slice(0, 6),
        adaNaskah: (t.match(/Latar Belakang/) ? true : false),
        kataLabel: (t.match(/(\d+) kata/) || [])[1] || '',
        teks: t.replace(/\s+/g, ' ').slice(0, 260),
      };
    });
    await page.screenshot({ path: `${OUT}/${d.nama}`, fullPage: false });
    console.log(d.nama, '=>', JSON.stringify(info, null, 2));
    await page.close();
  }
} finally { await browser.disconnect(); }