// UJI KLIK SEMUA TOMBOL DI LIVE mantrariset.com — pasangan uji-replika-edge.mjs
// Login pakai cookie sesi tersimpan (.data/live-cookies.json).
//
// Pakai: node scripts/uji-live-edge.mjs [rute...] [--headless] [--max=N] [--ulang]
// Hasil: docs/uji-live-edge/README.md + _hasil/<slug>.json + shots/<slug>.jpg
//
// PENGAMAN: tombol yang berpotensi memicu generasi AI / biaya kredit / aksi merusak
// DILEWATI (tidak diklik). Yang tetap diklik: navigasi, tab, chip filter, toggle,
// buka menu/popover/accordion.
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const EDGE = process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const LIVE = process.env.LIVE || 'https://mantrariset.com';
const COOKIE_LIVE = path.resolve('.data/live-cookies.json');
const HEADLESS = process.argv.includes('--headless');
const MAX = Number((process.argv.find((a) => a.startsWith('--max=')) || '').replace('--max=', '')) || 120;
const ULANG = process.argv.includes('--ulang');
const DIR = path.resolve('docs/uji-live-edge');
fs.mkdirSync(path.join(DIR, 'shots'), { recursive: true });
const HDIR = path.join(DIR, '_hasil');
fs.mkdirSync(HDIR, { recursive: true });

const PROYEK = '09dbb143-751e-4d62-a514-618c1f349816';
const DEFAULT = [
  '/dashboard/member', '/dashboard/member/proyek', '/dashboard/member/proyek-baru',
  '/dashboard/member/brainstorming', '/dashboard/member/olah-data', '/dashboard/member/custom',
  '/dashboard/member/parafrase', '/dashboard/member/novelty', '/dashboard/member/karil',
  '/dashboard/member/penulisan', '/dashboard/member/pembelajaran', '/dashboard/member/rapihkan',
  '/dashboard/member/revisi', '/dashboard/member/sidang', '/dashboard/member/turnitin',
  '/dashboard/member/citation', '/dashboard/member/verifikasi-referensi', '/dashboard/member/kelayakan-judul',
  '/dashboard/member/artikel-sinta', '/dashboard/member/artikel-sinta/baru', '/dashboard/member/artikel-scopus',
  '/dashboard/member/tuton', '/dashboard/member/ppt', '/dashboard/member/drillbit',
  '/dashboard/member/cari-ebook', '/dashboard/member/dosen-ai', '/dashboard/member/asisten',
  '/dashboard/member/komunitas', '/dashboard/member/tutorial', '/dashboard/member/affiliate',
  '/dashboard/member/kredit', '/dashboard/member/billing', '/dashboard/member/settings',
  '/dashboard/member/pedoman-kampus', '/dashboard/member/word',
  `/dashboard/member/studio/${PROYEK}`,
];
const RUTE_ARG = process.argv.slice(2).filter((a) => a.startsWith('/'));
const HALAMAN = RUTE_ARG.length ? RUTE_ARG : DEFAULT;

const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
const batas = (p, ms, fb) => Promise.race([p, new Promise((r) => setTimeout(() => r(fb), ms))]);
const T = Symbol('t');
const slugOf = (r) => r.replace(/^\//, '').replace(/[^a-z0-9]+/gi, '-').replace(/-$/, '').toLowerCase();

// aksi berisiko/biaya -> dilewati
const RUSAK = /hapus|keluar|logout|bayar|beli|batalkan|berhenti|nonaktif|putuskan|uninstall|setel ulang|reset|kosongkan|bersihkan|top ?up|isi ulang|langganan/i;
// tombol pemicu generasi AI / kirim / simpan -> dilewati (agar kredit tidak terpakai)
const GEN = /generate|hasilkan|buat |buat$|mulai|proses|jalankan|analisis|parafrase|periksa|cek |simpan|kirim|unggah|upload|unduh|download|tambah|susun|ringkas|terjemah|buatkan|lanjutkan|selesaikan/i;

const cookies = JSON.parse(fs.readFileSync(COOKIE_LIVE, 'utf8'));
const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: HEADLESS ? 'new' : false,
  protocolTimeout: 600000,
  args: (HEADLESS ? ['--no-sandbox', '--disable-gpu'] : ['--no-sandbox', '--start-maximized']).concat(['--disable-blink-features=AutomationControlled', '--lang=id-ID']),
  defaultViewport: HEADLESS ? { width: 1440, height: 960 } : { width: 1440, height: 960 },
});
const page = (await browser.pages())[0] || (await browser.newPage());
await page.setCookie(...cookies);

await page.evaluateOnNewDocument(() => {
  try { localStorage.setItem('mantra_info_update_seen', '1'); } catch {}
  window.__toastTerakhir = '';
  window.addEventListener('mr-toast', (e) => { try { window.__toastTerakhir = (e.detail && e.detail.pesan) || ''; } catch {} });
});

const galatKonsol = [];
page.on('pageerror', (e) => galatKonsol.push(String(e).slice(0, 160)));

// verifikasi login live
await page.goto(LIVE + '/dashboard/member', { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {});
await tidur(2500);
const loginOk = await page.evaluate(() => ({
  url: location.pathname,
  masuk: /keluar|log ?out/i.test(document.body.innerText),
  akun: (document.body.innerText.match(/\d+\s*kredit/i) || [''])[0],
}));
console.log('login live:', JSON.stringify(loginOk));
if (!loginOk.masuk) console.log('!! Peringatan: halaman tidak menunjukkan state login. Cek .data/live-cookies.json');

const daftarKlik = () => page.evaluate(() => {
  const terlihat = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none' && !el.closest('[hidden]'); };
  const label = (el) => (el.getAttribute('aria-label') || el.getAttribute('title') || el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70);
  const out = []; let i = 0;
  for (const el of document.querySelectorAll('button, a[href], [role="button"], [role="menuitem"], select, summary')) {
    if (!terlihat(el)) continue;
    if (el.closest('section[aria-label="Notifications alt+T"]')) continue;
    const idx = 'u' + (i++);
    try { el.setAttribute('data-uji-idx', idx); } catch {}
    out.push({ tag: el.tagName.toLowerCase(), teks: label(el), href: el.getAttribute('href') || '', idx, disabled: el.disabled || el.getAttribute('aria-disabled') === 'true' });
  }
  return out;
});

const snapshot = () => page.evaluate(() => {
  const str = document.documentElement.className + '|' + (document.querySelector('main') || document.body).innerHTML;
  let h = 5381; for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
  return {
    url: location.pathname + location.search, htmlClass: document.documentElement.className, hash: h, len: str.length,
    dialog: document.querySelectorAll('[role="dialog"],[aria-modal="true"],dialog[open]').length,
    pop: document.querySelectorAll('[data-mr-popover],[role="menu"],[data-radix-popper-content-wrapper],[data-state="open"]').length,
    toast: window.__toastTerakhir || '',
  };
});

const tutupDialog = async () => {
  await page.keyboard.press('Escape').catch(() => {});
  await tidur(150);
  if (await page.$('[role="dialog"]')) {
    const b = await page.$('[role="dialog"] [aria-label="Tutup"], [role="dialog"] button');
    if (b) await b.click().catch(() => {});
    await page.keyboard.press('Escape').catch(() => {});
    await tidur(200);
  }
};

const muatHasil = () => HALAMAN.map((r) => { try { return JSON.parse(fs.readFileSync(path.join(HDIR, slugOf(r) + '.json'), 'utf8')); } catch { return null; } }).filter(Boolean);
const tulisHasil = (p) => fs.writeFileSync(path.join(HDIR, slugOf(p.rute) + '.json'), JSON.stringify(p, null, 1));

for (const rute of HALAMAN) {
  const slug = slugOf(rute);
  if (!ULANG && fs.existsSync(path.join(HDIR, slug + '.json'))) { console.log(`\n### ${rute} (sudah ada, dilewati)`); continue; }
  process.stdout.write(`\n### ${rute}\n`);
  try {
    await page.goto(LIVE + rute, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await tidur(2200);
    await tutupDialog();
    const info = await page.evaluate(() => ({
      title: document.title,
      judul: [...document.querySelectorAll('main h1, main h2')].slice(0, 4).map((e) => e.innerText.replace(/\s+/g, ' ').trim()).filter(Boolean),
    }));
    await page.screenshot({ path: path.join(DIR, 'shots', slug + '.jpg'), type: 'jpeg', quality: 60 }).catch(() => {});
    const semua = (await batas(daftarKlik(), 30000, null)) || [];
    const unik = []; const seen = new Set();
    for (const el of semua) { const k = `${el.tag}|${el.teks}|${el.href}`; if (seen.has(k)) continue; seen.add(k); unik.push(el); }
    const diuji = unik.slice(0, MAX);
    console.log(`  tampilan: "${info.judul.join(' / ') || info.title}" | elemen unik: ${unik.length}`);

    const baris = [];
    for (const el of diuji) {
      if ((await page.evaluate(() => location.pathname + location.search)) !== rute) { await page.goto(LIVE + rute, { waitUntil: 'domcontentloaded', timeout: 90000 }); await tidur(1400); await tutupDialog(); }
      if (el.tag === 'a' && /^https?:/i.test(el.href) && !el.href.startsWith('https://mantrariset.com')) { baris.push([el.teks || el.href, `tautan keluar → ${el.href}`]); continue; }
      if (el.disabled) { baris.push([el.teks, 'nonaktif (disabled)']); continue; }
      if (RUSAK.test(el.teks)) { baris.push([el.teks, 'DILEWATI (aksi berisiko/biaya)']); continue; }
      if (el.tag !== 'a' && GEN.test(el.teks)) { baris.push([el.teks, 'DILEWATI (pemicu generasi AI/kirim — hemat kredit)']); continue; }

      const before = await batas(snapshot(), 25000, T);
      if (before === T) { baris.push([el.teks, 'halaman tidak merespons']); await page.goto(LIVE + rute, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {}); await tidur(1400); continue; }
      await batas(page.evaluate(() => { window.__toastTerakhir = ''; }), 8000, null);
      try {
        if (el.tag === 'select') {
          await batas(page.evaluate((t) => {
            const lab = (x) => (x.getAttribute('aria-label') || x.getAttribute('title') || x.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 70);
            const s = [...document.querySelectorAll('select')].find((x) => lab(x) === t);
            if (s && s.options.length > 1) { s.selectedIndex = (s.selectedIndex + 1) % s.options.length; s.dispatchEvent(new Event('change', { bubbles: true })); }
          }, el.teks), 20000, null);
        } else {
          const h = await batas(page.evaluateHandle((t, idx) => {
            const el = document.querySelector(`[data-uji-idx="${idx}"]`); if (el) return el;
            const lab = (x) => (x.getAttribute('aria-label') || x.getAttribute('title') || x.innerText || x.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70);
            return [...document.querySelectorAll('button, a[href], [role="button"], [role="menuitem"], summary')].find((x) => lab(x) === t) || null;
          }, el.teks, el.idx), 20000, null);
          if (h === null) { baris.push([el.teks, 'halaman tidak merespons']); continue; }
          const node = h.asElement();
          if (!node) { baris.push([el.teks, 'elemen tidak ada di DOM saat diklik (UI kondisional)']); continue; }
          await batas(node.evaluate((n) => n.scrollIntoView({ block: 'center' })), 8000, null).catch(() => {});
          await tidur(120);
          const klik = await batas(node.click({ delay: 20 }).then(() => true).catch(async () => { await node.evaluate((n) => n.click()).catch(() => {}); return true; }), 40000, T);
          if (klik === T) { baris.push([el.teks, 'klik memicu proses berat (>40 dtk)']); await page.goto(LIVE + rute, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {}); await tidur(1600); continue; }
        }
      } catch (e) { baris.push([el.teks, 'klik gagal: ' + String(e).slice(0, 50)]); continue; }
      await tidur(800);
      const after = await batas(snapshot(), 25000, T);
      if (after === T) { baris.push([el.teks, 'halaman tidak merespons setelah klik']); await page.goto(LIVE + rute, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {}); await tidur(1600); continue; }
      let fn;
      if (after.url !== before.url) fn = `pindah halaman → ${after.url}`;
      else if (after.dialog > before.dialog) fn = 'membuka dialog';
      else if (after.pop > before.pop) fn = 'membuka menu/popover';
      else if (after.toast) fn = `pesan (toast): ${after.toast.slice(0, 80)}`;
      else if (after.htmlClass !== before.htmlClass) fn = 'ganti tema terang/gelap';
      else if (after.hash !== before.hash) fn = after.len === before.len ? 'DOM berubah (status aktif berubah)' : `DOM berubah (${after.len - before.len >= 0 ? '+' : ''}${after.len - before.len} byte)`;
      else fn = 'tidak ada perubahan terlihat';
      baris.push([el.teks, fn]);
      await tutupDialog();
    }
    const hasil = { rute, info, jumlahUnik: unik.length, diuji: diuji.length, baris };
    tulisHasil(hasil);
    for (const [t, f] of baris) console.log(`   · ${t} :: ${f}`);
  } catch (e) {
    console.log(`  GAGAL rute ini: ${String(e).slice(0, 160)}`);
    try { await page.goto(LIVE + '/dashboard/member', { waitUntil: 'domcontentloaded' }); await tidur(1200); } catch {}
  }
}

// ringkas README
const arr = muatHasil();
let reaksi = 0, pelan = 0, lewat = 0;
for (const p of arr) for (const [, f] of p.baris) { if (/^DILEWATI/.test(f)) lewat++; else if (f === 'tidak ada perubahan terlihat') pelan++; else reaksi++; }
const md = ['# Uji klik semua tombol — LIVE mantrariset.com (Edge)', '', `Dibuat: ${new Date().toISOString()} · login: ${loginOk.masuk ? 'BERHASIL' : 'GAGAL'} ${loginOk.akun ? '· ' + loginOk.akun : ''}`, '', `Ringkas: **${reaksi} bereaksi**, ${pelan} tanpa perubahan, ${lewat} dilewati (berisiko/generasi).`, '', '| Halaman | Unik | Diuji | Bereaksi | Tanpa perubahan | Dilewati |', '|---|---|---|---|---|---|'];
for (const p of arr) { let r = 0, s = 0, l = 0; for (const [, f] of p.baris) { if (/^DILEWATI/.test(f)) l++; else if (f === 'tidak ada perubahan terlihat') s++; else r++; } md.push(`| \`${p.rute}\` | ${p.jumlahUnik} | ${p.diuji} | ${r} | ${s} | ${l} |`); }
md.push('');
for (const p of arr) { md.push(`## ${p.rute}`, '', `- **Tampilan:** \`${p.info.title}\`${p.info.judul.length ? ` — heading: ${p.info.judul.join(' · ')}` : ''}`, `- Screenshot: \`shots/${slugOf(p.rute)}.jpg\``, '', '| Tombol / tautan | Fungsi teramati |', '|---|---|'); for (const [t, f] of p.baris) md.push(`| ${(t || '(tanpa label)').replace(/\|/g, '/')} | ${f.replace(/\|/g, '/')} |`); md.push(''); }
fs.writeFileSync(path.join(DIR, 'README.md'), md.join('\n'));
if (galatKonsol.length) fs.writeFileSync(path.join(DIR, 'galat-konsol.txt'), [...new Set(galatKonsol)].join('\n'));
await browser.close();
console.log(`\nSelesai. Laporan: docs/uji-live-edge/README.md · ${reaksi} bereaksi, ${pelan} diam, ${lewat} dilewati`);
