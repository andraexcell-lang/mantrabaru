// Verifikasi ringan halaman Kunci AI: render, kolom kunci TIDAK terisi otomatis (autofill), tombol Uji jalan.
import puppeteer from 'puppeteer-core';

const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
const pages = await b.pages();
const page = pages.find((p) => !p.url().startsWith('devtools://')) || pages[0];

await page.goto('http://localhost:3000/dashboard/admin/kunci-ai', { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 3000));

const info = await page.evaluate(() => {
  const inp = document.querySelector('section form input[type="password"]');
  return {
    judul: document.body.innerText.includes('Kunci AI & Urutan Fallback'),
    baris: document.querySelectorAll('tbody tr').length,
    badge: document.body.innerText.match(/(\d+)\s*kunci/)?.[1] || '?',
    autoComplete: inp?.getAttribute('autocomplete'),
    kolomKunciTerisi: inp ? inp.value.length > 0 : null,
    isiKolom: inp ? inp.value.slice(0, 6) : '',
  };
});
console.log('judul:', info.judul, '| baris tabel:', info.baris, '| badge:', info.badge);
console.log('autoComplete kolom kunci:', info.autoComplete, '| terisi otomatis:', info.kolomKunciTerisi, info.isiKolom ? `("${info.isiKolom}…")` : '');

await page.evaluate(() => {
  const baris = [...document.querySelectorAll('tbody tr')].find((tr) => /Kunci utama/.test(tr.innerText));
  [...(baris?.querySelectorAll('button') || [])].find((x) => x.textContent.trim() === 'Uji')?.click();
});
await new Promise((r) => setTimeout(r, 9000));
const hasil = await page.evaluate(() => {
  const p = [...document.querySelectorAll('div')].filter((d) => /Kunci ini (bekerja|gagal)/.test(d.innerText) && d.innerText.length < 400).pop();
  return p ? p.innerText.replace(/\s+/g, ' ').slice(0, 220) : '(tidak ada panel uji)';
});
console.log('hasil uji kunci utama:', hasil);

await page.screenshot({ path: 'docs/live-capture/admin-kunci-ai.png', fullPage: true });
console.log('screenshot: docs/live-capture/admin-kunci-ai.png');
b.disconnect();