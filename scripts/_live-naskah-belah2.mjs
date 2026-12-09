// Ekstraksi naskah LIVE (v2): sertakan tabel, daftar pustaka, sampul.
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const ID = process.argv[2] || '09dbb143-751e-4d62-a514-618c1f349816';
const OUT = 'docs/live-capture';
const cookies = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));

const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 1000 });
  await page.setCookie(...cookies);
  await page.goto(`https://mantrariset.com/dashboard/member/studio/${ID}`, { waitUntil: 'networkidle2', timeout: 120000 });
  await new Promise((r) => setTimeout(r, 6000));

  const data = await page.evaluate(() => {
    const semua = [...document.querySelectorAll('div')];
    const kand = semua.filter((el) => /KATA PENGANTAR/i.test(el.innerText || '') && /DAFTAR PUSTAKA/i.test(el.innerText || ''));
    kand.sort((a, b) => (a.innerText || '').length - (b.innerText || '').length);
    const akar = kand[0];
    if (!akar) return { galat: 'akar tidak ditemukan' };

    // elemen "daun" = blok yang tidak memuat blok lain
    const daun = [...akar.querySelectorAll('h2,h3,p,table,ul,ol,figure')].filter((el) => {
      if (el.tagName === 'TABLE') return true;
      if (el.closest('table')) return false;
      if (el.tagName === 'P' || el.tagName === 'UL' || el.tagName === 'OL' || el.tagName === 'FIGURE') return !el.querySelector('table,ul,ol,p');
      return true;
    });
    // urutkan sesuai dokumen
    const urut = daun;
    const seksi = [];
    let kini = null;
    for (const el of urut) {
      const t = (el.innerText || '').replace(/\s+/g, ' ').trim();
      if (/^H[23]$/.test(el.tagName)) {
        if (kini) seksi.push(kini);
        kini = { level: el.tagName === 'H2' ? 2 : 3, judul: t, html: [el.outerHTML] };
      } else if (kini) {
        kini.html.push(el.outerHTML);
      } else {
        (seksi.sampul = seksi.sampul || []).push(el.outerHTML);
      }
    }
    if (kini) seksi.push(kini);

    return {
      meta: { judul: document.title, h1: (document.querySelector('h1')?.innerText || '').trim() },
      sampul: (seksi.sampul || []).join('\n'),
      seksi: seksi.map((s) => {
        const html = s.html.join('\n');
        return { level: s.level, judul: s.judul, html, panjang: html.length, teks: html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim(), jumlahTabel: (html.match(/<table/g) || []).length };
      }),
    };
  });

  fs.writeFileSync(`${OUT}/live-naskah-${ID}.json`, JSON.stringify(data, null, 2));
  console.log('sampul:', data.sampul ? data.sampul.length : 0, 'char');
  console.log('jumlah seksi:', (data.seksi || []).length);
  for (const s of data.seksi || []) console.log(`  [${s.level}] ${s.judul.slice(0, 60).padEnd(60)} teks=${String(s.teks.length).padStart(6)} tabel=${s.jumlahTabel}`);
} finally { await browser.disconnect(); }
