import puppeteer from 'puppeteer-core';

const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
const pages = await b.pages();
const page = pages.find((p) => !p.url().startsWith('devtools://')) || pages[0];

async function sv(el, v) {
  await el.evaluate((node, val) => {
    const proto = node.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
    const d = Object.getOwnPropertyDescriptor(proto, 'value');
    d.set.call(node, val);
    node.dispatchEvent(new Event('input', { bubbles: true }));
    node.dispatchEvent(new Event('change', { bubbles: true }));
  }, v);
}

// ---- 1) halaman baru ada?
await page.goto('http://localhost:3000/dashboard/admin/kunci-ai', { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 2500));
console.log('URL:', page.url());
const infoAwal = await page.evaluate(() => ({
  judul: document.body.innerText.includes('Kunci AI & Urutan Fallback'),
  barisTabel: document.querySelectorAll('tbody tr').length,
  jalur: document.body.innerText.match(/(\d+)\s*kunci siap/)?.[1] || '?',
}));
console.log('judul ada:', infoAwal.judul, '| baris tabel:', infoAwal.barisTabel, '| badge jalur:', infoAwal.jalur);

// ---- 2) tambah kunci kedua (stub lokal, supaya ada 2 kunci di jalur)
const inputPenyedia = await page.$$('select.field');
// form kunci: select pertama di halaman ini = penyedia
await page.evaluate(() => {
  const sel = document.querySelector('section form select.field');
  const d = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
  d.set.call(sel, 'kustom');
  sel.dispatchEvent(new Event('change', { bubbles: true }));
});
await new Promise((r) => setTimeout(r, 400));

const inputs = await page.$$('section form input');
// urutan: nama, baseUrl, model, apiKey, prioritas
const nama = await page.$('section form input[placeholder*="TokenHarbor"]');
const base = await page.$('section form input[placeholder*="tokenharbor"]');
const model = await page.$('section form input[placeholder*="deepseek-v4.1-flash"]');
const key = await page.$('section form input[type="password"]');
const prio = await page.$('section form input[type="number"]');
console.log('input ditemukan:', !!nama, !!base, !!model, !!key, !!prio);

await sv(nama, 'Cadangan Lokal (stub)');
await sv(base, 'http://127.0.0.1:8787/v1');
await sv(model, 'stub-akademik');
await sv(prio, '2');
await page.evaluate(() => [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === 'Tambah kunci').click());
await new Promise((r) => setTimeout(r, 3000));
const setelah = await page.evaluate(() => ({
  baris: document.querySelectorAll('tbody tr').length,
  teks: document.body.innerText.slice(0, 0),
}));
console.log('baris tabel setelah tambah:', setelah.baris);

// ---- 3) uji kunci utama dari tabel
await page.evaluate(() => {
  const baris = [...document.querySelectorAll('tbody tr')].find((tr) => /Kunci utama/.test(tr.innerText));
  [...baris.querySelectorAll('button')].find((x) => x.textContent.trim() === 'Uji')?.click();
});
await new Promise((r) => setTimeout(r, 8000));
const hasilUji = await page.evaluate(() => {
  const p = [...document.querySelectorAll('div')].filter((d) => /Kunci ini (bekerja|gagal)/.test(d.innerText) && d.innerText.length < 400).pop();
  return p ? p.innerText.replace(/\s+/g, ' ').slice(0, 200) : '(tidak ada panel uji)';
});
console.log('hasil uji kunci utama:', hasilUji);

await page.screenshot({ path: 'docs/live-capture/admin-kunci-ai.png', fullPage: true });
console.log('screenshot: docs/live-capture/admin-kunci-ai.png');
b.disconnect();