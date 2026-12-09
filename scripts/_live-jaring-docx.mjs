// 1) Catat semua permintaan jaringan halaman Studio LIVE. 2) Unduh docx LIVE.
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const URL_LIVE = process.argv[2] || 'https://mantrariset.com/dashboard/member/studio/09dbb143-751e-4d62-a514-618c1f349816';
const cookies = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const cookieHeader = cookies.map((c) => `${c.name}=${c.value}`).join('; ');

const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
try {
  const page = await browser.newPage();
  const reqs = [];
  page.on('request', (r) => reqs.push({ m: r.method(), t: r.resourceType(), u: r.url() }));
  await page.setCookie(...cookies);
  await page.goto(URL_LIVE, { waitUntil: 'networkidle2', timeout: 120000 });
  await new Promise((r) => setTimeout(r, 4000));
  const unik = {};
  reqs.forEach((r) => {
    if (/mantrariset\.com/.test(r.u) && !/\.(png|jpg|jpeg|svg|woff2?|ico|css|js)$/i.test(r.u)) unik[r.m + ' ' + r.u] = (unik[r.m + ' ' + r.u] || 0) + 1;
  });
  console.log('PERMINTAAN NON-ASET:');
  Object.keys(unik).filter((k) => /api|docx|proyek|studio|trpc|_rsc|json/i.test(k)).forEach((k) => console.log('  ', k));
  await page.close();
} finally { await browser.disconnect(); }

// Docx live
const kandidatUrl = [
  `https://mantrariset.com/api/studio/09dbb143-751e-4d62-a514-618c1f349816/docx`,
];
for (const u of kandidatUrl) {
  try {
    const r = await fetch(u, { headers: { cookie: cookieHeader, 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36 Edg/158.0.0.0' } });
    console.log('\nDOCX', u, '→', r.status, r.headers.get('content-type'), r.headers.get('content-length'));
    if (r.ok) {
      const b = Buffer.from(await r.arrayBuffer());
      fs.writeFileSync('docs/live-capture/live-word.docx', b);
      console.log('  tersimpan', b.length, 'bita');
    }
  } catch (e) { console.log('  GAGAL', u, e.message); }
}
