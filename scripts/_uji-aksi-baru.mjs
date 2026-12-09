import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const DB = '.data/db.json';
const BAK = '.data/db.uji-backup.json';
fs.copyFileSync(DB, BAK);
console.log('backup db ->', BAK);

const PID = '6f36b7fe-3156-45da-8907-df845d161421';
const baca = () => JSON.parse(fs.readFileSync(DB, 'utf8'));
const hitung = () => {
  const p = baca().proyek.find((x) => x.id === PID);
  return { sub: p.bab.reduce((a, b) => a + b.sub.length, 0), progres: p.progres };
};
const sebelum = hitung();
console.log('SEBELUM: total sub', sebelum.sub, '| progres', sebelum.progres);

const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
const page = await browser.newPage();
page.on('dialog', async (d) => { console.log('dialog:', d.type(), d.message().slice(0, 80)); await d.accept(); });
await page.goto('http://localhost:3000/', { waitUntil: 'domcontentloaded' });
const login = await page.evaluate(async () => {
  const r = await fetch('/api/auth/signin/credentials', {
    method: 'POST', redirect: 'manual',
    headers: { 'Content-Type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', callbackUrl: '/dashboard/member' }),
  });
  return r.status;
});
console.log('login', login);
await page.goto(`http://localhost:3000/dashboard/member/studio/${PID}`, { waitUntil: 'networkidle2', timeout: 90000 });

// ---- 1) UJI TOMBOL PENJELASAN ----
const judulSub = await page.evaluate(() => {
  const b = document.querySelector('button[title^="Jelaskan sub-bab"]');
  const h3 = b?.parentElement?.querySelector('h3');
  return h3?.textContent?.trim() || '';
});
console.log('sub untuk penjelasan:', judulSub);
await page.evaluate(() => document.querySelector('button[title^="Jelaskan sub-bab"]').click());
let panel = '';
for (let i = 0; i < 60; i++) {
  await new Promise((r) => setTimeout(r, 1000));
  panel = await page.evaluate(() => {
    const p = [...document.querySelectorAll('div')].find((d) => d.textContent?.includes('Penjelasan sub-bab') && d.className?.includes('border-emerald'));
    return p ? p.innerText : '';
  });
  if (panel && !panel.includes('Menyusun penjelasan')) break;
}
console.log('panel penjelasan panjang:', panel.length);
console.log('panel potongan:', panel.slice(0, 200).replace(/\n/g, ' | '));
const dbSetelahPenjelasan = baca().proyek.find((x) => x.id === PID);
const subPertama = dbSetelahPenjelasan.bab[0].sub[0];
console.log('db s.penjelasan:', subPertama.penjelasan ? String(subPertama.penjelasan).length + ' char' : 'TIDAK ADA');

// ---- 2) UJI TOMBOL HAPUS SUB-BAB ----
const judulHapus = await page.evaluate(() => {
  const btns = [...document.querySelectorAll('button[aria-label="Hapus sub-bab"]')];
  const b = btns[btns.length - 1];
  return b?.parentElement?.querySelector('h3')?.textContent?.trim() || '';
});
console.log('sub yang akan dihapus:', judulHapus);
await page.evaluate(() => {
  const btns = [...document.querySelectorAll('button[aria-label="Hapus sub-bab"]')];
  btns[btns.length - 1].click();
});
await new Promise((r) => setTimeout(r, 5000));
const sesudah = hitung();
console.log('SESUDAH: total sub', sesudah.sub, '| progres', sesudah.progres);
console.log('hapus berhasil:', sesudah.sub === sebelum.sub - 1 ? 'YA' : 'TIDAK');

await page.screenshot({ path: 'docs/live-capture/replika-uji-penjelasan.png' });
await page.close();
await browser.disconnect();

fs.copyFileSync(BAK, DB);
console.log('db dipulihkan dari backup');