import puppeteer from 'puppeteer-core';
const BASE = 'http://localhost:3000';
const PID = '0f4fb14a-1814-450a-b8d1-93819cadd197';
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
try {
  const page = await browser.newPage();
  await page.goto(`${BASE}/dashboard/member/studio/${PID}`, { waitUntil: 'networkidle2', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 2000));
  // buka accordion Alat AI
  await page.evaluate(() => { const d = [...document.querySelectorAll('details')].find((x) => /Alat AI/i.test(x.textContent || '')); if (d) d.open = true; });
  await new Promise((r) => setTimeout(r, 300));
  // pilih tugas 'kerangka' + klik Jalankan
  const hasil = await page.evaluate(async () => {
    const d = [...document.querySelectorAll('details')].find((x) => /Alat AI/i.test(x.textContent || ''));
    const sel = d.querySelector('select');
    const setter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
    setter.call(sel, 'kata-kunci');
    sel.dispatchEvent(new Event('change', { bubbles: true }));
    const btn = [...d.querySelectorAll('button')].find((b) => /Jalankan/i.test(b.textContent));
    btn.click();
    return { diklik: true };
  });
  // tunggu hasil (maks 90 s)
  let teks = '';
  for (let i = 0; i < 45; i++) {
    await new Promise((r) => setTimeout(r, 2000));
    teks = await page.evaluate(() => {
      const d = [...document.querySelectorAll('details')].find((x) => /Alat AI/i.test(x.textContent || ''));
      const box = d?.querySelector('.prose');
      return box ? (box.innerText || '').slice(0, 300) : '';
    });
    if (teks && teks.length > 3) break;
  }
  const err = await page.evaluate(() => { const d = [...document.querySelectorAll('details')].find((x) => /Alat AI/i.test(x.textContent || '')); return (d?.innerText || '').match(/⚠[^\n]*/)?.[0] || ''; });
  console.log(JSON.stringify({ ...hasil, adaHasil: teks.length > 3, hasilTeks: teks.replace(/\s+/g, ' '), galat: err }, null, 2));
  await page.screenshot({ path: 'docs/live-capture/alat-ai-studio.png', fullPage: false });
} finally { await browser.disconnect(); }
