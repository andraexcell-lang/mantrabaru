import puppeteer from 'puppeteer-core';
const BASE = 'http://localhost:3000';
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
try {
  for (const [path, shot] of [['/dashboard/member/proyek', 'dashboard-proyek-nyata.png'], ['/dashboard/member', 'dashboard-member-nyata.png']]) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 1000 });
    await page.goto(BASE + path, { waitUntil: 'networkidle2', timeout: 90000 });
    await new Promise((r) => setTimeout(r, 3000));
    const info = await page.evaluate(() => {
      const nyata = document.querySelector('.mr-proyek-nyata');
      const judul = nyata ? [...nyata.querySelectorAll('a p:first-child')].map((p) => p.textContent.trim()) : [];
      const statisSembunyi = [...document.querySelectorAll('button[aria-label="Hapus proyek"]')].every((b) => b.closest('ul')?.style.display === 'none');
      return { adaDaftarNyata: !!nyata, jumlah: judul.length, judul, statisSembunyi };
    });
    await page.screenshot({ path: `docs/live-capture/${shot}`, fullPage: false });
    console.log(path, '=>', JSON.stringify(info, null, 2));
    await page.close();
  }
} finally { await browser.disconnect(); }