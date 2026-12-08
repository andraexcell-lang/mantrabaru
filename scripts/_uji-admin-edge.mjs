// Uji halaman admin /dashboard/admin/ai di Edge (sesi admin): isi penyedia kustom →
// Uji sambungan (harus sukses ke stub 8787) → Simpan pengaturan AI.
import puppeteer from 'puppeteer-core';

const URL = 'http://localhost:3000/dashboard/admin/ai';
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
const page = await browser.newPage();
await page.goto(URL, { waitUntil: 'networkidle2' });
console.log('url:', page.url());

const setVal = (el, v) => {
  const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  const d = Object.getOwnPropertyDescriptor(proto, 'value');
  d.set.call(el, v);
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
};
await page.evaluate(() => { window.__sv = (el, v) => {
  const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  const d = Object.getOwnPropertyDescriptor(proto, 'value'); d.set.call(el, v);
  el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }));
}; void 0; });
void setVal;

// 1) Pilih penyedia "Kustom"
await page.evaluate(() => {
  const sel = [...document.querySelectorAll('select')].find((s) => [...s.options].some((o) => /Kustom/.test(o.textContent)));
  sel.value = 'kustom';
  sel.dispatchEvent(new Event('change', { bubbles: true }));
});
await new Promise((r) => setTimeout(r, 400));

// 2) Isi Base URL + model (stub lokal), aktifkan AI
const terisi = await page.evaluate(() => {
  const inputs = [...document.querySelectorAll('input')];
  const base = inputs.find((i) => (i.placeholder || '').includes('127.0.0.1:11434'));
  const model = inputs.find((i) => (i.placeholder || '').includes('llama3.1'));
  const aktif = [...document.querySelectorAll('input[type=checkbox]')].find((c) => /Aktifkan AI/.test(c.closest('label')?.textContent || ''));
  if (base) window.__sv(base, 'http://127.0.0.1:8787/v1');
  if (model) window.__sv(model, 'stub-akademik');
  if (aktif && !aktif.checked) aktif.click();
  return { base: !!base, model: !!model, aktif: !!aktif };
});
console.log('kolom ditemukan:', JSON.stringify(terisi));
await new Promise((r) => setTimeout(r, 300));

// 3) Klik "Uji sambungan"
await page.evaluate(() => {
  [...document.querySelectorAll('button')].find((b) => /Uji sambungan/.test(b.textContent))?.click();
});
await new Promise((r) => setTimeout(r, 3500));
const uji = await page.evaluate(() => {
  const el = [...document.querySelectorAll('div')].filter((d) => /Sambungan (berhasil|gagal)/.test(d.textContent || ''))
    .sort((a, b) => a.innerText.length - b.innerText.length)[0];
  return el ? el.innerText.replace(/\n+/g, ' | ').slice(0, 240) : '(tak ada panel)';
});
console.log('HASIL UJI:', uji);

// 4) Simpan pengaturan
await page.evaluate(() => {
  [...document.querySelectorAll('button')].find((b) => /Simpan pengaturan AI/.test(b.textContent))?.click();
});
await new Promise((r) => setTimeout(r, 2500));
const simpan = await page.evaluate(() => {
  const badge = [...document.querySelectorAll('span')].find((s) => /AI (siap dipakai|belum aktif)/.test(s.textContent || ''));
  const toast = [...document.querySelectorAll('*')].map((e) => e.textContent || '').find((s) => /tersimpan|Tersimpan/i.test(s) && s.length < 80);
  return { badge: badge ? badge.textContent.trim() : '', toast: toast ? toast.slice(0, 80) : '' };
});
console.log('setelah simpan:', JSON.stringify(simpan));

await browser.disconnect();
process.exit(0);
