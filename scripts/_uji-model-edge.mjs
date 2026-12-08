import puppeteer from 'puppeteer-core';

const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
const pages = await browser.pages();
const page = pages.find((p) => !p.url().startsWith('devtools://')) || pages[0];

await page.goto('http://localhost:3000/dashboard/admin/ai', { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 1500));
console.log('url:', page.url());

const sebelum = await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => /Ambil daftar model/.test(x.textContent));
  return { ada: !!b, opsiDatalist: document.querySelectorAll('#model-ai option').length };
});
console.log('tombol ada:', sebelum.ada, '| opsi awal:', sebelum.opsiDatalist);

if (sebelum.ada) {
  await page.evaluate(() => [...document.querySelectorAll('button')].find((x) => /Ambil daftar model/.test(x.textContent)).click());
  // tunggu sampai datalist terisi (maks 25s)
  let hasil = null;
  for (let i = 0; i < 50; i++) {
    await new Promise((r) => setTimeout(r, 500));
    hasil = await page.evaluate(() => {
      const opsi = [...document.querySelectorAll('#model-ai option')].map((o) => o.value);
      const t = [...document.querySelectorAll('div,p,span')].map((d) => d.textContent || '').find((s) => /model ditemukan/.test(s) && s.length < 260);
      return { jumlah: opsi.length, contoh: opsi.slice(0, 6), pesan: t || '' };
    });
    if (hasil.jumlah > 0) break;
  }
  console.log('opsi datalist:', hasil.jumlah);
  console.log('contoh:', hasil.contoh.join(', '));
  console.log('pesan:', hasil.pesan);

  // pilih model berbayar (tanpa :free) supaya siap dipakai setelah top-up
  const isi = await page.evaluate(() => {
    const el = document.querySelector('input[list="model-ai"]');
    if (!el) return 'input tidak ada';
    const d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    d.set.call(el, 'deepseek-v4.1-flash');
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    return el.value;
  });
  console.log('model diisi:', isi);
  await page.evaluate(() => [...document.querySelectorAll('button')].find((x) => /Simpan pengaturan AI/.test(x.textContent))?.click());
  await new Promise((r) => setTimeout(r, 2500));
  const badge = await page.evaluate(() => [...document.querySelectorAll('span')].map((s) => s.textContent).filter((s) => /AI (siap dipakai|belum aktif)/.test(s)));
  console.log('badge:', badge.join(' | '));
}
await page.screenshot({ path: 'docs/live-capture/uji-admin-model.png', fullPage: false });
console.log('screenshot: docs/live-capture/uji-admin-model.png');
browser.disconnect();