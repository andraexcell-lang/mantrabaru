// Uji tombol "Generate AI (stream)" di Edge yang sedang terbuka (remote debugging 9222).
import puppeteer from 'puppeteer-core';

const URL = 'http://localhost:3000/dashboard/member/studio/4551556e-554e-467e-aac9-1677ccb39ef1';
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
const page = await browser.newPage();
await page.goto(URL, { waitUntil: 'domcontentloaded' });

try { await page.waitForSelector('div[contenteditable="true"]', { timeout: 15000 }); } catch {}

const adaTombol = await page.evaluate(() => [...document.querySelectorAll('button')].some((b) => b.textContent.includes('Generate AI (stream)')));
console.log('tombol stream ada di UI:', adaTombol);
if (!adaTombol) { await browser.disconnect(); process.exit(0); }

const panjang = () => page.evaluate(() => (document.querySelector('div[contenteditable="true"]')?.innerText || '').length);

await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Generate AI (stream)'));
  b.click();
});

const jejak = [];
for (let i = 0; i < 16; i++) {
  await new Promise((r) => setTimeout(r, 300));
  jejak.push(await panjang());
}
console.log('panjang editor per 300ms:', jejak.join(' → '));
const unik = new Set(jejak).size;
console.log('mengalir (naik bertahap):', unik > 3 && jejak[jejak.length - 1] > jejak[0]);

await new Promise((r) => setTimeout(r, 2500));
const info = await page.evaluate(() => {
  const t = [...document.querySelectorAll('*')].map((e) => e.textContent || '').find((s) => s.includes('Draf AI selesai'));
  const ed = document.querySelector('div[contenteditable="true"]');
  return { panjangAkhir: (ed?.innerText || '').length, paragraf: ed ? ed.querySelectorAll('p').length : 0, toast: t ? t.slice(0, 90) : '' };
});
console.log('akhir:', JSON.stringify(info));
await browser.disconnect();
process.exit(0);
