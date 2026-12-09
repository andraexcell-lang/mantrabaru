import puppeteer from 'puppeteer-core';

let b;
try {
  b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });
} catch (e) {
  console.log('EDGE TIDAK HIDUP:', e.message);
  process.exit(0);
}
const pages = await b.pages();
console.log('jumlah tab:', pages.length);
for (const p of pages) {
  console.log('TAB:', p.url());
}
const p = pages.find((x) => x.url().includes('/studio/') && x.url().includes('/word'));
if (!p) { console.log('TAB STUDIO/WORD LIVE TIDAK DITEMUKAN'); process.exit(0); }
console.log('\n=== TAB TERPILIH:', p.url());

// cari anchor ke onlyoffice di dokumen utama
const links = await p.evaluate(() => {
  const out = [];
  for (const a of document.querySelectorAll('a[href]')) {
    if (/onlyoffice/i.test(a.href)) out.push({ t: (a.textContent || '').trim().slice(0, 60), h: a.href });
  }
  return out;
});
console.log('\nLINK onlyoffice di halaman utama:', JSON.stringify(links, null, 2));

// daftar iframe
const frames = p.frames();
console.log('\nJUMLAH FRAME:', frames.length);
for (const f of frames) console.log(' -', f.name(), '|', f.url().slice(0, 200));
