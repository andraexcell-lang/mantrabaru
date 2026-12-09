// Analisis mendalam halaman Studio LIVE: struktur, bab/sub-bab, sitasi, tabel, referensi.
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const URL_LIVE = process.argv[2] || 'https://mantrariset.com/dashboard/member/studio/09dbb143-751e-4d62-a514-618c1f349816';
const OUT = 'docs/live-capture';
const TAG = process.argv[3] || '09dbb143';
fs.mkdirSync(OUT, { recursive: true });

const cookies = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 1000 });
  await page.setCookie(...cookies);
  await page.goto(URL_LIVE, { waitUntil: 'networkidle2', timeout: 120000 });
  await new Promise((r) => setTimeout(r, 6000));

  const data = await page.evaluate(() => {
    const out = {};
    out.judul = document.title;

    // 1. Semua heading
    out.heading = [...document.querySelectorAll('h1,h2,h3,h4,h5')].map((h) => ({
      tag: h.tagName, id: h.id || '', cls: (h.className || '').toString().slice(0, 60),
      teks: (h.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 140),
    })).filter((h) => h.teks);

    // 2. Kelas yang sering muncul
    const freq = {};
    document.querySelectorAll('*').forEach((el) => {
      const c = el.getAttribute('class'); if (!c) return;
      c.split(/\s+/).forEach((k) => { if (k) freq[k] = (freq[k] || 0) + 1; });
    });
    out.kelas = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 70);

    // 3. Kandidat akar naskah
    const semua = [...document.querySelectorAll('div,section,article,main')];
    const kandidat = [];
    for (const el of semua) {
      const t = el.innerText || '';
      if (/KATA PENGANTAR/i.test(t) && /DAFTAR PUSTAKA/i.test(t)) {
        kandidat.push({
          tag: el.tagName, cls: (el.className || '').toString().slice(0, 120),
          panjang: t.length, anak: el.children.length,
          teksAwal: t.replace(/\s+/g, ' ').slice(0, 120),
        });
      }
    }
    out.kandidatAkar = kandidat.slice(-12);

    // 4. Sitasi (tautan bergaris biru)
    const ta = [...document.querySelectorAll('a')].filter((a) => /sitasi|cite|kutip/i.test((a.className || '').toString() + ' ' + (a.getAttribute('href') || '') + ' ' + (a.getAttribute('data-') || '')));
    out.sitasi = { jumlah: ta.length, contoh: ta.slice(0, 10).map((a) => ({ teks: (a.innerText || '').trim(), cls: (a.className || '').toString().slice(0, 80), href: a.getAttribute('href') || '' })) };
    // Sitasi bergaya (Penulis, Tahun)
    const pol = (document.body.innerText || '').match(/\([A-Z][A-Za-zÀ-ÿ.,\- ]+,\s*(19|20)\d\d\)/g) || [];
    out.polaSitasi = { jumlah: pol.length, unik: [...new Set(pol)].slice(0, 40) };

    // 5. Tabel
    const tb = [...document.querySelectorAll('table')];
    out.tabel = { jumlah: tb.length, contoh: tb.slice(0, 5).map((t) => ({ baris: t.querySelectorAll('tr').length, teksAwal: (t.innerText || '').replace(/\s+/g, ' ').slice(0, 200) })) };

    // 6. Tombol / label fitur
    out.tombol = [...new Set([...document.querySelectorAll('button,a')].map((b) => (b.innerText || '').replace(/\s+/g, ' ').trim()).filter((x) => x && x.length < 40))].slice(0, 160);

    // 7. Nomor kredit
    out.adaKredit = /kredit/i.test(document.body.innerText || '');

    return out;
  });

  fs.writeFileSync(`${OUT}/live-struktur-${TAG}.json`, JSON.stringify(data, null, 2));

  // Simpan HTML akar naskah
  const akar = await page.evaluate(() => {
    const semua = [...document.querySelectorAll('div,section,article')];
    const kandidat = semua.filter((el) => /KATA PENGANTAR/i.test(el.innerText || '') && /DAFTAR PUSTAKA/i.test(el.innerText || ''));
    if (!kandidat.length) return '';
    kandidat.sort((a, b) => (a.innerText || '').length - (b.innerText || '').length);
    return kandidat[0].outerHTML;
  });
  fs.writeFileSync(`${OUT}/live-naskah-${TAG}.html`, akar);
  fs.writeFileSync(`${OUT}/live-teks-penuh-${TAG}.txt`, await page.evaluate(() => document.body.innerText || ''));

  console.log('HEADING:'); data.heading.forEach((h) => console.log(' ', h.tag.padEnd(3), h.teks));
  console.log('\nKANDIDAT AKAR:'); console.log(JSON.stringify(data.kandidatAkar, null, 1));
  console.log('\nSITASI:', JSON.stringify(data.sitasi, null, 1));
  console.log('\nPOLA SITASI:', JSON.stringify(data.polaSitasi, null, 1));
  console.log('\nTABEL:', JSON.stringify(data.tabel, null, 1));
  console.log('\nPANJANG NASKAH HTML:', akar.length);
} finally { await browser.disconnect(); }
