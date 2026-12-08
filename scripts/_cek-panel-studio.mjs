import puppeteer from 'puppeteer-core';
const BASE = 'http://localhost:3000';
const PID = process.argv[2] || '6f36b7fe-3156-45da-8907-df845d161421';
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
try {
  const page = await browser.newPage();
  const errs = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  await page.goto(`${BASE}/dashboard/member/studio/${PID}`, { waitUntil: 'networkidle2', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 2500));
  const info = await page.evaluate(() => ({
    url: location.pathname,
    teks: (document.body.innerText || '').slice(0, 1200).replace(/\s+/g, ' '),
    adaAlat: /Alat AI/i.test(document.body.innerText || ''),
    detailsCount: document.querySelectorAll('details').length,
  }));
  console.log(JSON.stringify({ ...info, errs }, null, 2));
} finally { await browser.disconnect(); }
