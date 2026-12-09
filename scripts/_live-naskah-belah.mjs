// Belah naskah LIVE menjadi struktur: depan (front matter), bab/sub-bab, pustaka, lampiran.
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const ID = process.argv[2] || '09dbb143-751e-4d62-a514-618c1f349816';
const URL_LIVE = `https://mantrariset.com/dashboard/member/studio/${ID}`;
const OUT = 'docs/live-capture';
const cookies = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));

const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 1000 });
  await page.setCookie(...cookies);
  await page.goto(URL_LIVE, { waitUntil: 'networkidle2', timeout: 120000 });
  await new Promise((r) => setTimeout(r, 6000));

  const data = await page.evaluate(() => {
    // akar naskah = div terdalam yang memuat KATA PENGANTAR dan DAFTAR PUSTAKA
    const semua = [...document.querySelectorAll('div')];
    const kand = semua.filter((el) => /KATA PENGANTAR/i.test(el.innerText || '') && /DAFTAR PUSTAKA/i.test(el.innerText || ''));
    kand.sort((a, b) => (a.innerText || '').length - (b.innerText || '').length);
    const akar = kand[0];
    if (!akar) return { galat: 'akar tidak ditemukan' };

    const blok = [...akar.querySelectorAll('h2,h3,p,table,ol,ul,figure')]
      .filter((el) => !el.closest('table') && !el.closest('figure'));

    const seksi = [];
    let kini = { level: 0, judul: '(awal)', html: [], atas: [] };
    const buka = (lvl, j) => { seksi.push(kini); kini = { level: lvl, judul: j, html: [] }; };

    // bagian sebelum heading pertama = sampul
    const sampul = [];
    let mulai = 0;
    for (let i = 0; i < blok.length; i++) {
      const el = blok[i];
      if (/^H[23]$/.test(el.tagName) && (el.innerText || '').trim()) { mulai = i; break; }
      sampul.push(el.outerHTML);
    }
    kini = { level: 0, judul: '(sampul)', html: sampul };

    for (let i = mulai; i < blok.length; i++) {
      const el = blok[i];
      const t = (el.innerText || '').replace(/\s+/g, ' ').trim();
      if (/^H[23]$/.test(el.tagName)) {
        buka(el.tagName === 'H2' ? 2 : 3, t);
        kini.html.push(el.outerHTML);
      } else {
        kini.html.push(el.outerHTML);
      }
    }
    seksi.push(kini);
    return {
      meta: {
        judul: document.title,
        h1: (document.querySelector('h1')?.innerText || '').trim(),
      },
      seksi: seksi.map((s) => ({ level: s.level, judul: s.judul, html: s.html.join('\n'), panjang: s.html.join('\n').length, teks: s.html.join(' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(), jumlahTabel: (s.html.join('').match(/<table/g) || []).length })),
    };
  });

  fs.writeFileSync(`${OUT}/live-naskah-${ID}.json`, JSON.stringify(data, null, 2));
  console.log('META:', JSON.stringify(data.meta));
  console.log('\nSEKSI:');
  for (const s of data.seksi) {
    console.log(`  [${s.level}] ${s.judul.slice(0, 70).padEnd(70)} html=${String(s.panjang).padStart(7)} teks=${String(s.teks.length).padStart(6)} tabel=${s.jumlahTabel} | ${s.teks.slice(0, 80)}`);
  }
} finally { await browser.disconnect(); }
