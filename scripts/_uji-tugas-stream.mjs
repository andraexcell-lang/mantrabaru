// Uji E2E streaming per TUGAS lewat /api/ai/generate (dari halaman Edge = sesi admin, cookie ikut).
import puppeteer from 'puppeteer-core';

const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
const pages = await b.pages();
const page = pages.find((p) => !p.url().startsWith('devtools://')) || pages[0];
if (!page.url().startsWith('http://localhost:3000')) {
  await page.goto('http://localhost:3000/dashboard/admin/prompt', { waitUntil: 'domcontentloaded', timeout: 60000 });
}
console.log('halaman uji:', page.url());
console.log('halaman prompt termuat:', await page.evaluate(() => document.body.innerText.includes('Struktur Prompt per Jenis Fitur')));

const proyekId = '6f36b7fe-3156-45da-8907-df845d161421'; // proyek penelitian Kota Medan (milik u-dedi, diakses admin)
for (const tugas of ['kerangka', 'abstrak', 'paragraf']) {
  const hasil = await page.evaluate(async ([pid, t]) => {
    const r = await fetch('/api/ai/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ proyekId: pid, bab: 1, tugas: t, data: { teks: 'Kinerja pegawai dipengaruhi motivasi kerja.' } }),
    });
    const teks = await r.text();
    return { status: r.status, awal: teks.slice(0, 260).replace(/\s+/g, ' '), panjang: teks.length };
  }, [proyekId, tugas]);
  console.log(`\n[tugas=${tugas}] status ${hasil.status} | ${hasil.panjang} karakter`);
  console.log('  ', hasil.awal);
}

b.disconnect();