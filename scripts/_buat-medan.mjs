// BUKA EDGE (persisten, tetap terbuka) -> LOGIN REPLIKA -> BUAT PROYEK PENELITIAN
// Pakai: node scripts/_buat-medan.mjs [--headless] [--tetap]
//   --tetap  : Edge dibiarkan terbuka setelah selesai (default: tetap terbuka juga,
//              karena Edge diluncurkan detached dengan profil .data/edge-profil)
// Hasil: docs/live-capture/buat-medan/<langkah>.png + hasil.json
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import puppeteer from 'puppeteer-core';

const EDGE = process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = process.env.BASE || 'http://localhost:3000';
const EMAIL = process.env.EMAIL || 'dedibusro5@gmail.com';
const PASS = process.env.PASS || '321penelitianku';
const JUDUL = process.env.JUDUL || 'Pengaruh Motivasi Kerja dan Budaya Organisasi terhadap Kinerja Pegawai Dinas Pendidikan Kota Medan';
const HEADLESS = process.argv.includes('--headless');
const PORT = Number(process.env.CDP_PORT || 9222);
const PROFIL = path.resolve(process.env.PROFIL || '.data/edge-profil');

const DIR = path.resolve('docs/live-capture/buat-medan');
fs.mkdirSync(DIR, { recursive: true });
fs.mkdirSync(PROFIL, { recursive: true });
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log(...a);

// ---- 1. nyalakan Edge (detached, profil sendiri) lalu sambung via CDP ----
const versiCdp = async () => {
  for (const host of ['127.0.0.1', '[::1]']) {
    try {
      const r = await fetch(`http://${host}:${PORT}/json/version`, { signal: AbortSignal.timeout(1500) });
      if (r.ok) return await r.json();
    } catch {}
  }
  return null;
};

let info = await versiCdp();
if (info) log('Edge sudah menyala di port', PORT);
else {
  log('== 0. menyalakan Edge ==', path.basename(EDGE));
  const args = [
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${PROFIL}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--start-maximized',
    '--disable-features=msEdgeSidebarV2',
    'about:blank',
  ];
  const anak = spawn(EDGE, HEADLESS ? ['--headless=new', ...args] : args, { detached: true, stdio: 'ignore' });
  anak.unref();
  for (let i = 0; i < 80 && !info; i++) { await tidur(500); info = await versiCdp(); }
  if (!info) throw new Error('Edge gagal menyala / CDP tidak merespons');
}
log('  Edge:', info.Browser);

const browser = await puppeteer.connect({ browserURL: `http://127.0.0.1:${PORT}`, defaultViewport: null, protocolTimeout: 600000 });
const page = (await browser.pages())[0] || (await browser.newPage());
await page.setViewport(null).catch(() => {});
page.on('pageerror', (e) => log('[pageerror]', String(e).slice(0, 160)));

await page.evaluateOnNewDocument(() => {
  // modal "Info Update" hanya menutup bila kunci == versi (lihat InfoUpdateModal.jsx)
  try { localStorage.setItem('mantra_info_update_seen', '1791392434119'); } catch {}
  window.__toastTerakhir = '';
  window.addEventListener('mr-toast', (e) => { try { window.__toastTerakhir = (e.detail && e.detail.pesan) || ''; } catch {} });
  const asli = window.addEventListener;
  window.addEventListener = function (t, f, o) { if (t === 'beforeinstallprompt') return undefined; return asli.call(this, t, f, o); };
});

const shot = async (nama) => {
  const f = path.join(DIR, nama + '.png');
  await page.screenshot({ path: f });
  log('  screenshot ->', path.relative(process.cwd(), f));
};

// ---- 2. LOGIN ----
log('== 1. buka /login dan login ==');
await page.goto(BASE + '/login', { waitUntil: 'domcontentloaded' });
await tidur(800);
log('  judul halaman:', await page.title());
const loginOk = await page.evaluate(async (email, password) => {
  const r = await fetch('/api/auth/callback/credentials', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, redirect: 'manual',
    body: JSON.stringify({ email, password, 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  });
  return { status: r.status, cookieHttpOnly: !document.cookie.includes('session-token') };
}, EMAIL, PASS);
log('  login:', JSON.stringify(loginOk));

await page.goto(BASE + '/dashboard/member', { waitUntil: 'domcontentloaded' });
await tidur(1800);
const masuk = await page.evaluate(() => ({
  url: location.pathname,
  keluar: /keluar|log ?out/i.test(document.body.innerText),
  nama: (document.body.innerText.match(/dedi busro5/i) || [''])[0],
}));
log('  verifikasi login:', JSON.stringify(masuk));
await shot('1-dashboard');

// ---- 3. FORM PROYEK BARU ----
log('== 2. buka form proyek baru ==');
await page.goto(BASE + '/dashboard/member/proyek-baru', { waitUntil: 'domcontentloaded' });
await page.waitForSelector('#judul', { timeout: 30000 });
await tidur(1200);
await shot('2-form-kosong');

const tutupModal = () => page.evaluate(() => {
  for (const b of document.querySelectorAll('button')) {
    const t = (b.innerText || '').trim();
    if (/^(mengerti|tutup)$/i.test(t)) { b.click(); return t; }
  }
  return '';
});
log('  tutup modal:', JSON.stringify(await tutupModal()));
await tidur(400);

log('== 3. isi judul + identitas ==');
const IDENT = {
  '#judul': JUDUL,
  '#kampus': process.env.KAMPUS || 'Universitas Negeri Medan',
  '#jur': process.env.JUR || 'Manajemen Pendidikan',
  '#fak': process.env.FAK || 'Fakultas Ilmu Pendidikan',
  '#nim': process.env.NIM || '8236172001',
};
await page.evaluate((pasangan) => {
  const setVal = (el, v) => {
    const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, v);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  };
  for (const [sel, v] of Object.entries(pasangan)) {
    const el = document.querySelector(sel);
    if (el) setVal(el, v);
  }
}, IDENT);
await tidur(600);

// pilih opsi pada grup radio berdasarkan aria-label grup + teks opsi
const pilihRadio = (grup, opsi) => page.evaluate((g, o) => {
  const rapi = (s) => String(s || '').replace(/\s+/g, ' ').trim();
  for (const rg of document.querySelectorAll('div[role="radiogroup"]')) {
    if (rapi(rg.getAttribute('aria-label')).toLowerCase() !== g.toLowerCase()) continue;
    const anggota = [...rg.querySelectorAll('button[role="radio"], input[type="radio"]')];
    const label = (el) => rapi(el.innerText || el.value || el.getAttribute('aria-label'));
    const target = anggota.find((el) => label(el) === o) || anggota.find((el) => label(el).startsWith(o));
    if (!target) return { grup: g, opsi: o, hasil: [] };
    target.click();
    return { grup: g, opsi: o, hasil: [label(target).slice(0, 60)], jumlahOpsi: anggota.length };
  }
  return { grup: g, opsi: o, hasil: [], catatan: 'grup tidak ditemukan' };
}, grup, opsi);

log('  jenis penelitian:', JSON.stringify(await pilihRadio('Jenis penelitian', 'Skripsi')));
await tidur(300);
log('  metode penelitian:', JSON.stringify(await pilihRadio('Metode penelitian', 'Kuantitatif')));
await tidur(300);
log('  tahap pengerjaan:', JSON.stringify(await pilihRadio('Tahap pengerjaan', 'Skripsi Penuh')));
await tidur(500);

const isi = await page.evaluate(() => {
  const g = (s) => { const e = document.querySelector(s); return e ? e.value : null; };
  const aktif = [...document.querySelectorAll('[role="radio"][aria-checked="true"], [aria-checked="true"]')].map((n) => (n.innerText || n.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 40));
  return { judul: g('#judul'), nama: g('#nama'), nim: g('#nim'), kampus: g('#kampus'), jur: g('#jur'), fak: g('#fak'), terpilih: aktif };
});
log('  isi form:', JSON.stringify(isi, null, 1));
await shot('3-form-terisi');

// ---- 4. SUBMIT ----
log('== 4. klik "Buat proyek" ==');
const infoTombol = await page.evaluate(() => {
  const kandidat = [];
  for (const b of document.querySelectorAll('button, [role="button"]')) {
    const t = (b.innerText || b.textContent || '').replace(/\s+/g, ' ').trim();
    if (!/^buat proyek$/i.test(t)) continue;
    const r = b.getBoundingClientRect();
    kandidat.push({ el: b, terlihat: r.width > 1 && r.height > 1 });
  }
  const b = (kandidat.find((k) => k.terlihat) || kandidat[0] || {}).el;
  if (!b) return { ketemu: false, jumlah: kandidat.length };
  b.setAttribute('data-uji-submit', '1');
  return { ketemu: true, jumlah: kandidat.length, disabled: b.disabled };
});
log('  tombol:', JSON.stringify(infoTombol));
if (!infoTombol.ketemu) throw new Error('tombol "Buat proyek" tidak ditemukan');
await page.evaluate(() => { const b = document.querySelector('[data-uji-submit="1"]'); b.scrollIntoView({ block: 'center' }); b.click(); });

let idProyek = '';
let toastLalu = '';
const t0 = Date.now();
while (Date.now() - t0 < 120000) {
  const st = await page.evaluate(() => ({ url: location.href, toast: window.__toastTerakhir || '' }));
  const m = st.url.match(/studio\/([0-9a-f-]{8,})/);
  if (m) { idProyek = m[1]; log('  redirect ke studio:', st.url); break; }
  if (st.toast && st.toast !== toastLalu) { toastLalu = st.toast; log('  toast:', st.toast); }
  await tidur(1000);
}
await tidur(3000);
await shot('4-studio-baru');
const akhir = await page.evaluate(() => ({
  url: location.href,
  judul: document.title,
  h1: (document.querySelector('h1')?.innerText || '').replace(/\s+/g, ' ').trim(),
  adaJudul: document.body.innerText.includes('Pengaruh Motivasi Kerja dan Budaya Organisasi'),
  cuplikan: document.body.innerText.slice(0, 200).replace(/\s+/g, ' '),
}));
log('  akhir:', JSON.stringify(akhir, null, 1));

// ---- 5. cek halaman daftar proyek ----
await page.goto(BASE + '/dashboard/member/proyek', { waitUntil: 'domcontentloaded' });
await tidur(1800);
const adaDiDaftar = await page.evaluate(() => document.body.innerText.includes('Pengaruh Motivasi Kerja dan Budaya Organisasi'));
await shot('5-daftar-proyek');
log('  tampil di daftar proyek:', adaDiDaftar);

// kembali ke studio proyek baru (biar Edge berhenti di halaman kerja)
if (idProyek) { await page.goto(`${BASE}/dashboard/member/studio/${idProyek}`, { waitUntil: 'domcontentloaded' }); await tidur(2500); }

const hasil = { waktu: new Date().toISOString(), judul: JUDUL, login: loginOk, masuk, isi, idProyek, akhir, adaDiDaftar };
fs.writeFileSync(path.join(DIR, 'hasil.json'), JSON.stringify(hasil, null, 1));
log('== SELESAI ==', JSON.stringify({ idProyek, adaDiDaftar }));

// Edge dibiarkan terbuka (diluncurkan detached); cukup lepaskan CDP.
browser.disconnect();
process.exit(0);