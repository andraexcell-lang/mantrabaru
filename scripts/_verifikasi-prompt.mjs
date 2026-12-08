// Verifikasi halaman /dashboard/admin/prompt via Edge (sesi admin) + screenshot + uji panel Alat AI di Studio.
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://localhost:3000';
const OUT = 'docs/live-capture';
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
try {
  const page = await browser.newPage();
  await page.goto(`${BASE}/dashboard/admin/prompt`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1500));

  const info = await page.evaluate(() => {
    const body = document.body.innerText || '';
    const barisTabel = document.querySelectorAll('tbody tr').length;
    const details = document.querySelectorAll('details').length;
    const ikonHilang = document.querySelectorAll('svg').length === 0;
    // kumpulkan judul stat
    const stat = [...document.querySelectorAll('section, div')].map((e) => e.getAttribute?.('data-label')).filter(Boolean);
    return {
      judul: document.title,
      adaHeader: /Struktur Prompt/i.test(body),
      barisTabel,
      details,
      jumlahSvg: document.querySelectorAll('svg').length,
      potongan: body.slice(0, 700).replace(/\s+/g, ' '),
    };
  });

  await page.screenshot({ path: `${OUT}/admin-prompt.png`, fullPage: true });
  console.log(JSON.stringify(info, null, 2));
} finally {
  await browser.disconnect();
}
