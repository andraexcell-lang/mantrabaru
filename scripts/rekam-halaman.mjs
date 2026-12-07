/**
 * rekam-halaman.mjs — rekam halaman publik dari live (mantrariset.com) lalu
 * bersihkan supaya bisa ditampilkan apa adanya oleh replika.
 *
 * Hasil:
 *   1) docs/live-capture/<nama>.html  -> HTML penuh (bahan uji cek-halaman.mjs)
 *   2) public/rekaman/halaman/<slug>.html -> potongan yang di-inject oleh page.js
 *      mode "body" : seluruh isi <body> tanpa <script>, <noscript>,
 *                    <div hidden> (streaming Next) dan <section Notifications> (Toaster)
 *      mode "main" : isi <main>…</main> saja (layout mereplika chrome-nya sendiri)
 *
 * Pakai: node scripts/rekam-halaman.mjs [nama1,nama2] [--masuk]
 *
 * Tanpa --masuk halaman diambil anonim. Dengan --masuk skrip membuka Edge
 * (headful, supaya Turnstile lolos), masuk memakai akun uji, memindahkan
 * cookie sesi ke fetch biasa, lalu merekam HTML yang disajikan server (persis
 * seperti capture lama yang juga diambil saat sudah login).
 */
import fs from 'node:fs';
import path from 'node:path';

const MASUK = process.argv.includes('--masuk');
const BROWSER = process.argv.includes('--browser'); // rekam page.content() seperti capture lama
const EMAIL = process.env.EMAIL || 'dedibusro5@gmail.com';
const PASS = process.env.PASS || '321penelitianku';
const EDGE = process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

/** Buka Edge headful & login ke live (Turnstile lolos di mode headful). */
async function masukBrowser() {
  const { default: puppeteer } = await import('puppeteer-core');
  const browser = await puppeteer.launch({
    executablePath: EDGE,
    headless: false,
    args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1440,1600'],
    defaultViewport: { width: 1440, height: 1600 },
  });
  const page = await browser.newPage();
  await page.goto(LIVE + '/login', { waitUntil: 'networkidle2', timeout: 90000 });
  await page.waitForSelector('#email', { timeout: 30000 });
  await page.type('#email', EMAIL, { delay: 10 });
  await page.type('#password', PASS, { delay: 10 });
  for (let i = 0; i < 40; i++) {
    const t = await page.evaluate(() => {
      const el = document.querySelector('input[name="cf-turnstile-response"]');
      return el ? el.value : '';
    });
    if (t) break;
    await new Promise((r) => setTimeout(r, 1000));
  }
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 60000 }).catch(() => {}),
    page.click('button[type=submit]'),
  ]);
  await new Promise((r) => setTimeout(r, 2000));
  const url = page.url();
  const kue = await page.cookies(LIVE);
  console.log('>> login live:', /\/login/i.test(url) ? 'GAGAL (masih di /login)' : 'OK', '| cookie:', kue.length);
  return { browser, page, kue: kue.map((c) => `${c.name}=${c.value}`).join('; ') };
}

/** Login lalu kembalikan header Cookie untuk fetch biasa. */
async function cookieMasuk() {
  const sesi = await masukBrowser();
  try {
    return sesi.kue;
  } finally {
    await sesi.browser.close();
  }
}

const LIVE = 'https://mantrariset.com';
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';

const HALAMAN = [
  { nama: 'coba', url: '/coba', slug: 'coba', mode: 'body' },
  { nama: 'coba__skripsi', url: '/coba/skripsi', slug: 'coba-skripsi', mode: 'body' },
  { nama: 'panduan', url: '/panduan', slug: 'panduan', mode: 'main' },
  { nama: 'asisten', url: '/asisten', slug: 'asisten', mode: 'body' },
  { nama: 'reset-password', url: '/reset-password', slug: 'reset-password', mode: 'body' },
  // varian dengan token (form isian) — tidak dipakai uji cek-halaman (rutenya /reset-password juga)
  { nama: 'reset-password-token', url: '/reset-password?token=uji123', slug: 'reset-password-form', mode: 'body', capture: false },
  { nama: 'word-addin', url: '/word-addin', slug: 'word-addin', mode: 'body' },
];

const akar = process.cwd();
const dirCapture = path.join(akar, 'docs', 'live-capture');
const dirRekaman = path.join(akar, 'public', 'rekaman', 'halaman');

/** Ambil isi <body>…</body>. */
function isiBody(html) {
  const m = html.match(/<body\b[^>]*>([\s\S]*)<\/body>/i);
  return m ? m[1] : html;
}

/** Ambil isi <main …>…</main> pertama. */
function isiMain(html) {
  const m = html.match(/<main\b([^>]*)>([\s\S]*?)<\/main>/i);
  return m ? { attr: m[1], isi: m[2] } : null;
}

/**
 * Buang elemen berpasangan (tag pembuka..penutup) yang cocok dengan `uji`
 * terhadap atribut tag pembuka. Penghitungan kedalaman supaya div bersarang aman.
 */
function buangBlok(html, tag, uji) {
  const buka = new RegExp('<' + tag + '\\b([^>]*)>', 'gi');
  let hasil = '';
  let pos = 0;
  let m;
  while ((m = buka.exec(html))) {
    if (m.index < pos) continue; // sudah terlewati
    if (!uji(m[1] || '')) continue;
    // cari penutup berpasangan
    const re = new RegExp('</?' + tag + '\\b[^>]*>', 'gi');
    re.lastIndex = m.index + m[0].length;
    let dalam = 1;
    let akhir = html.length;
    let t;
    while ((t = re.exec(html))) {
      if (/^<\//.test(t[0])) dalam -= 1;
      else dalam += 1;
      if (dalam === 0) {
        akhir = t.index + t[0].length;
        break;
      }
    }
    hasil += html.slice(pos, m.index);
    pos = akhir;
    buka.lastIndex = akhir;
  }
  hasil += html.slice(pos);
  return hasil;
}

function bersihkan(html) {
  let s = html;
  s = s.replace(/<script\b[\s\S]*?<\/script>/gi, '');
  s = buangBlok(s, 'noscript', () => true);
  // hanya atribut hidden yang berdiri sendiri (bukan kelas seperti "overflow-hidden")
  s = buangBlok(s, 'div', (a) => /(^|\s)hidden(=|\s|$)/.test(a));
  s = buangBlok(s, 'section', (a) => /aria-label="Notifications/.test(a));
  s = buangBlok(s, 'template', () => true);
  return s.trim();
}

const hanya = process.argv.slice(2).filter((a) => !a.startsWith('--')).join(',').split(',').filter(Boolean);
fs.mkdirSync(dirCapture, { recursive: true });
fs.mkdirSync(dirRekaman, { recursive: true });

const sesi = BROWSER ? await masukBrowser() : null;
const kue = MASUK && !sesi ? await cookieMasuk() : sesi?.kue || '';

for (const h of HALAMAN) {
  if (hanya.length && !hanya.includes(h.nama)) continue;
  let html;
  let status;
  if (sesi) {
    await sesi.page.goto(LIVE + h.url, { waitUntil: 'networkidle2', timeout: 90000 }).catch(() => {});
    await new Promise((r) => setTimeout(r, 600));
    html = await sesi.page.content();
    status = 200;
  } else {
    const res = await fetch(LIVE + h.url, {
      headers: {
        'user-agent': UA,
        'accept-language': 'id-ID,id;q=0.9',
        ...(kue ? { cookie: kue } : {}),
      },
    });
    html = await res.text();
    status = res.status;
    if (!res.ok) {
      console.log(`GAGAL ${h.url} -> ${res.status}`);
      continue;
    }
  }
  const body = bersihkan(isiBody(html));
  let potong = body;
  let ket = '';
  if (h.mode === 'main') {
    const m = isiMain(body);
    if (!m) {
      console.log(`LEWAT ${h.url}: mode main tapi <main> tak ditemukan`);
      continue;
    }
    potong = bersihkan(m.isi);
    ket = ` main[${m.attr.trim()}]`;
  }
  fs.writeFileSync(path.join(dirRekaman, h.slug + '.html'), potong);
  if (h.capture !== false) fs.writeFileSync(path.join(dirCapture, h.nama + '.html'), html);
  console.log(
    `${h.url} -> ${status} ${html.length} B | capture ${h.nama}.html | ${h.mode} ${potong.length} B${ket}`
  );
}

if (sesi) await sesi.browser.close();