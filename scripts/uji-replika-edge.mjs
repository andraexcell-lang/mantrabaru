// UJI FITUR REPLIKA DI EDGE: login, buka tiap halaman dasbor, klik SEMUA tombol/tautan/select
// satu per satu, lalu catat apa yang terjadi (pindah halaman, dialog, popover, toast, DOM berubah)
// + screenshot tiap halaman.
//
// Pakai: node scripts/uji-replika-edge.mjs [rute...] [--headless] [--max=N]
// Hasil: docs/uji-replika-edge/README.md  +  docs/uji-replika-edge/shots/<slug>.png
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const EDGE = process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = process.env.BASE || 'http://localhost:3000';
const EMAIL = process.env.EMAIL || 'dedibusro5@gmail.com';
const PASS = process.env.PASS || '321penelitianku';
const HEADLESS = process.argv.includes('--headless');
const MAX = Number((process.argv.find((a) => a.startsWith('--max=')) || '').replace('--max=', '')) || 120;
const DIR = path.resolve('docs/uji-replika-edge');
fs.mkdirSync(path.join(DIR, 'shots'), { recursive: true });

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
  '/dashboard/member/studio/09dbb143-751e-4d62-a514-618c1f349816',
  '/dashboard/member/studio/706d725f-efdc-46d3-92c5-6e6a7a41bcb1',
  '/dashboard/member/studio/8ee249b2-1f79-447c-afc6-97d503e85a24',
  '/dashboard/member/studio/c79e4bc0-4b43-4d3d-b0f2-41977e9c9f6c',
];
const RUTE_ARG = process.argv.slice(2).filter((a) => a.startsWith('/'));
const HALAMAN = RUTE_ARG.length ? RUTE_ARG : DEFAULT;

const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
const batas = (p, ms, fb) => Promise.race([p, new Promise((r) => setTimeout(() => r(fb), ms))]);
const TIMEOUT = Symbol('timeout');
const slugOf = (r) => r.replace(/^\//, '').replace(/[^a-z0-9]+/gi, '-').replace(/-$/, '').toLowerCase();
const RUSAK = /hapus|keluar|logout|bayar|beli|batalkan|berhenti|nonaktif|putuskan|uninstall|setel ulang|reset|hapus semua|kosongkan|bersihkan/i;

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: HEADLESS ? 'new' : false,
  protocolTimeout: 600000,
  args: HEADLESS ? ['--no-sandbox', '--disable-gpu'] : ['--no-sandbox', '--start-maximized'],
  defaultViewport: HEADLESS ? { width: 1440, height: 960 } : null,
});
const page = (await browser.pages())[0] || (await browser.newPage());
if (HEADLESS) await page.setViewport({ width: 1440, height: 960 });

// hasil per rute disimpan agar bisa dilanjutkan (resume) bila proses berhenti
const ULANG = process.argv.includes('--ulang');
const HDIR = path.join(DIR, '_hasil');
fs.mkdirSync(HDIR, { recursive: true });
const muatHasil = () => HALAMAN.map((r) => { try { return JSON.parse(fs.readFileSync(path.join(HDIR, slugOf(r) + '.json'), 'utf8')); } catch { return null; } }).filter(Boolean);
const tulisHasil = (p) => fs.writeFileSync(path.join(HDIR, slugOf(p.rute) + '.json'), JSON.stringify(p, null, 1));
const susunDariHasil = () => HALAMAN.map((r) => { try { return JSON.parse(fs.readFileSync(path.join(HDIR, slugOf(r) + '.json'), 'utf8')); } catch { return null; } }).filter(Boolean);

const galatKonsol = [];
page.on('pageerror', (e) => galatKonsol.push(String(e).slice(0, 160)));

// harness: kumpulkan toast (event 'mr-toast') + blokir prompt install + lewati modal info
await page.evaluateOnNewDocument(() => {
  try { localStorage.setItem('mantra_info_update_seen', '1'); } catch {}
  window.__toastTerakhir = '';
  window.addEventListener('mr-toast', (e) => { try { window.__toastTerakhir = (e.detail && e.detail.pesan) || ''; } catch {} });
  const asli = window.addEventListener;
  window.addEventListener = function (t, f, o) { if (t === 'beforeinstallprompt') return undefined; return asli.call(this, t, f, o); };
});

// ---- login (di dalam Edge) ----
await page.goto(BASE + '/login', { waitUntil: 'domcontentloaded' });
const loginOk = await page.evaluate(async (email, password) => {
  const r = await fetch('/api/auth/callback/credentials', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, redirect: 'manual',
    body: JSON.stringify({ email, password, 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  });
  return { status: r.status, cookie: document.cookie.includes('session-token') };
}, EMAIL, PASS);
console.log('login:', JSON.stringify(loginOk));

// verifikasi login: buka dasbor, cek apakah termuat sebagai pengguna (ada tombol 'Keluar')
await page.goto(BASE + '/dashboard/member', { waitUntil: 'domcontentloaded' }).catch(() => {});
await tidur(1500);
loginOk.masuk = await page.evaluate(() => /keluar|log ?out/i.test(document.body.innerText) && !/masuk|login/i.test(document.title));
loginOk.akun = await page.evaluate(() => {
  const m = document.body.innerText.match(/(\d+)\s*kredit/i);
  return m ? m[0] : '';
});
console.log('login (verifikasi):', JSON.stringify(loginOk));

// ---- helper di halaman ----
const daftarKlik = () => page.evaluate(() => {
  const terlihat = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none' && !el.closest('[hidden]');
  };
  const label = (el) => (el.getAttribute('aria-label') || el.getAttribute('title') || el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70);
  const out = [];
  let i = 0;
  for (const el of document.querySelectorAll('button, a[href], [role="button"], [role="menuitem"], select, summary')) {
    if (!terlihat(el)) continue;
    if (el.closest('section[aria-label="Notifications alt+T"]')) continue;
    const tag = el.tagName.toLowerCase();
    const teks = label(el);
    const href = el.getAttribute('href') || '';
    const idx = 'u' + (i++);
    try { el.setAttribute('data-uji-idx', idx); } catch {}
    out.push({ tag, teks, href, idx, disabled: el.disabled || el.getAttribute('aria-disabled') === 'true' });
  }
  return out;
});

const snapshot = () => page.evaluate(() => {
  const main = document.querySelector('main') || document.body;
  const html = main.innerHTML;
  let h = 5381;
  for (let i = 0; i < html.length; i++) h = ((h << 5) + h + html.charCodeAt(i)) | 0;
  return {
    url: location.pathname + location.search,
    hash: h, len: html.length,
    dialog: document.querySelectorAll('[role="dialog"],[data-dialog]').length,
    pop: document.querySelectorAll('[data-mr-popover]').length,
    toast: window.__toastTerakhir || '',
  };
});

const tutupDialog = async () => {
  await page.keyboard.press('Escape').catch(() => {});
  await tidur(120);
  const ada = await page.$('[role="dialog"]');
  if (ada) {
    const tombol = await page.$('[role="dialog"] [aria-label="Tutup"], [role="dialog"] button');
    if (tombol) await tombol.click().catch(() => {});
    await page.keyboard.press('Escape').catch(() => {});
    await tidur(150);
  }
};

const laporan = muatHasil();
for (const sudah of laporan) tulisHasil(sudah);
let totalTombol = 0, totalReaksi = 0, totalPelan = 0, totalLewat = 0;

for (const rute of HALAMAN) {
  const slug = slugOf(rute);
  if (!ULANG && laporan.some((p) => p.rute === rute)) { console.log(`\n### ${rute} (sudah ada, dilewati)`); continue; }
  process.stdout.write(`\n### ${rute}\n`);
  try {
  await page.goto(BASE + rute, { waitUntil: 'domcontentloaded' });
  await tidur(1200);
  await tutupDialog();

  const info = await page.evaluate(() => ({
    title: document.title,
    judul: [...document.querySelectorAll('main h1, main h2')].slice(0, 4).map((e) => e.innerText.replace(/\s+/g, ' ').trim()).filter(Boolean),
  }));
  await page.screenshot({ path: path.join(DIR, 'shots', slug + '.jpg'), type: 'jpeg', quality: 60 }).catch(() => {});

  // daftar unik
  const semua = (await batas(daftarKlik(), 30000, null)) || [];
  const unik = [];
  const seen = new Set();
  for (const el of semua) {
    const key = `${el.tag}|${el.teks}|${el.href}`;
    if (seen.has(key)) continue;
    seen.add(key); unik.push(el);
  }
  const diuji = unik.slice(0, MAX);

  const baris = [];
  for (const el of diuji) {
    // kembali ke halaman bila tombol sebelumnya pindah
    if ((await page.evaluate(() => location.pathname + location.search)) !== rute) {
      await page.goto(BASE + rute, { waitUntil: 'domcontentloaded' });
      await tidur(900); await tutupDialog();
    }
    if (el.tag === 'a' && /^https?:/i.test(el.href)) { baris.push([el.teks || el.href, `tautan keluar → ${el.href}`]); continue; }
    if (el.disabled) { baris.push([el.teks, 'nonaktif (disabled)']); continue; }
    if (RUSAK.test(el.teks)) { baris.push([el.teks, 'DILEWATI (aksi berisiko: hapus/keluar/bayar)']); totalLewat++; continue; }

    const before = await batas(snapshot(), 25000, TIMEOUT);
    if (before === TIMEOUT) { baris.push([el.teks, 'halaman tidak merespons (dimuat ulang)']); await page.goto(BASE + rute, { waitUntil: 'domcontentloaded' }).catch(() => {}); await tidur(900); totalPelan++; continue; }
    await batas(page.evaluate(() => { window.__toastTerakhir = ''; }), 10000, null);
    let dipakai = 'click';
    try {
      if (el.tag === 'select') {
        await batas(page.evaluate((t) => {
          const s = [...document.querySelectorAll('select')].find((x) => ((x.getAttribute('aria-label') || x.getAttribute('title') || x.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 70)) === t);
          if (s && s.options.length > 1) { s.selectedIndex = (s.selectedIndex + 1) % s.options.length; s.dispatchEvent(new Event('change', { bubbles: true })); }
        }, el.teks), 25000, null);
        dipakai = 'ubah pilihan';
      } else {
        const h = await batas(page.evaluateHandle((t, href, idx) => {
          const el = document.querySelector(`[data-uji-idx="${idx}"]`);
          if (el) return el;
          const els = [...document.querySelectorAll('button, a[href], [role="button"], [role="menuitem"], summary')];
          return els.find((x) => ((x.getAttribute('aria-label') || x.getAttribute('title') || x.innerText || x.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70)) === t && (!href || x.getAttribute('href') === href)) || null;
        }, el.teks, el.tag === 'a' ? el.href : '', el.idx), 25000, null);
        if (h === null) { baris.push([el.teks, 'halaman tidak merespons saat mencari elemen']); await page.goto(BASE + rute, { waitUntil: 'domcontentloaded' }).catch(() => {}); await tidur(900); totalPelan++; continue; }
        const node = h.asElement();
        if (!node) {
          const ada = await batas(page.evaluate((t) => {
            const bs = [...document.querySelectorAll('button, a[href], [role="button"], [role="menuitem"], select, summary, div, span')];
            return bs.some((x) => ((x.getAttribute('aria-label') || x.getAttribute('title') || x.innerText || x.textContent || '').replace(/\s+/g, ' ').trim()) === t);
          }, el.teks), 15000, false);
          baris.push([el.teks, ada ? 'elemen ada tapi tidak bisa diklik (tertutup/berubah state)' : 'elemen tidak ada di DOM saat diklik (UI kondisional)']);
          continue;
        }
        await batas(node.evaluate((n) => n.scrollIntoView({ block: 'center' })), 10000, null).catch(() => {});
        await tidur(120);
        const klik = await batas(node.click({ delay: 20 }).then(() => true).catch(async () => { await node.evaluate((n) => n.click()).catch(() => {}); return true; }), 40000, TIMEOUT);
        if (klik === TIMEOUT) { baris.push([el.teks, 'klik memicu proses berat (tidak selesai ≤40 dtk)']); await page.goto(BASE + rute, { waitUntil: 'domcontentloaded' }).catch(() => {}); await tidur(1200); totalTombol++; totalReaksi++; continue; }
      }
    } catch (e) {
      baris.push([el.teks, 'klik gagal: ' + String(e).slice(0, 60)]); continue;
    }
    await tidur(900);
    const after = await batas(snapshot(), 25000, TIMEOUT);
    if (after === TIMEOUT) { baris.push([el.teks, 'halaman tidak merespons setelah klik (dimuat ulang)']); await page.goto(BASE + rute, { waitUntil: 'domcontentloaded' }).catch(() => {}); await tidur(900); totalTombol++; totalReaksi++; continue; }
    totalTombol++;

    let fungsi;
    if (after.url !== before.url) fungsi = `pindah halaman → ${after.url}`;
    else if (after.dialog > before.dialog) fungsi = 'membuka dialog';
    else if (after.pop > before.pop) fungsi = 'membuka menu/popover';
    else if (after.toast) fungsi = `pesan (toast): ${after.toast.slice(0, 80)}`;
    else if (after.hash !== before.hash) fungsi = after.len === before.len ? 'DOM berubah (status/kelas aktif berubah)' : `DOM berubah (${after.len - before.len >= 0 ? '+' : ''}${after.len - before.len} byte)`;
    else fungsi = 'tidak ada perubahan terlihat';

    if (fungsi !== 'tidak ada perubahan terlihat') totalReaksi++; else totalPelan++;
    baris.push([el.teks, fungsi]);
    await tutupDialog();
  }

  const hasil = { rute, info, jumlahUnik: unik.length, diuji: diuji.length, baris };
  laporan.push(hasil);
  tulisHasil(hasil);
  console.log(`  tampilan: "${info.judul}" | heading: ${info.judul.join(' / ') || '-'}`);
  console.log(`  elemen unik: ${unik.length}, diuji: ${diuji.length}`);
  } catch (e) {
    console.log(`  GAGAL rute ini: ${String(e).slice(0, 160)}`);
    try { await page.goto(BASE + '/dashboard/member', { waitUntil: 'domcontentloaded' }); await tidur(1000); } catch {}
  }
  fs.writeFileSync(path.join(DIR, 'README.md'), susun(susunDariHasil(), false));
}

function susun(arr, akhir) {
  let reaksi = 0, pelan = 0, lewat = 0;
  for (const p of arr) for (const [, f] of p.baris) { if (f.startsWith('DILEWATI')) lewat++; else if (f === 'tidak ada perubahan terlihat') pelan++; else reaksi++; }
  const md = ['# Uji klik semua tombol — replika (Edge)', '',
    `Dibuat: ${new Date().toISOString()} · mode: ${HEADLESS ? 'headless' : 'HEADFUL (Edge tampil)'} · login: ${loginOk.masuk ? 'BERHASIL' : (loginOk.status || '-')} ${loginOk.cookie ? '(cookie sesi OK)' : ''} ${loginOk.akun ? '· ' + loginOk.akun : ''}`, '',
    `Ringkas: **${reaksi} bereaksi**, ${pelan} tanpa perubahan terlihat, ${lewat} dilewati (berisiko).`, '',
    '| Halaman | Elemen unik | Diuji | Bereaksi | Tanpa perubahan | Dilewati |', '|---|---|---|---|---|---|'];
  for (const p of arr) {
    let r = 0, s = 0, l = 0;
    for (const [, f] of p.baris) { if (f.startsWith('DILEWATI')) l++; else if (f === 'tidak ada perubahan terlihat') s++; else r++; }
    md.push(`| \`${p.rute}\` | ${p.jumlahUnik} | ${p.diuji} | ${r} | ${s} | ${l} |`);
  }
  md.push('');
  for (const p of arr) {
    md.push(`## ${p.rute}`, '', `- **Tampilan:** \`${p.info.title}\`${p.info.judul.length ? ` — heading: ${p.info.judul.join(' · ')}` : ''}`);
    md.push(`- Screenshot: \`shots/${p.rute.replace(/^\//, '').replace(/[^a-z0-9]+/gi, '-').replace(/-$/, '').toLowerCase()}.jpg\``);
    md.push('', '| Tombol / tautan | Fungsi teramati |', '|---|---|');
    for (const [t, f] of p.baris) md.push(`| ${(t || '(tanpa label)').replace(/\|/g, '/')} | ${f.replace(/\|/g, '/')} |`);
    md.push('');
  }
  return md.join('\n');
}

fs.writeFileSync(path.join(DIR, 'README.md'), susun(susunDariHasil(), true));
if (galatKonsol.length) fs.writeFileSync(path.join(DIR, 'galat-konsol.txt'), [...new Set(galatKonsol)].join('\n'));
await browser.close();
console.log(`\nSelesai. Laporan: docs/uji-replika-edge/README.md · total ${totalTombol} tombol (${totalReaksi} bereaksi, ${totalPelan} tanpa perubahan, ${totalLewat} dilewati)`);
