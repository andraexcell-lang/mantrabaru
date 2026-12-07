// Uji KLIK nyata (browser) untuk kontrol yang tadinya mati:
//  - CustomLive: Mulai baru, unggah berkas, Baca skripsi, select sitasi
//  - ArtikelSintaBaruForm: Cari Nama, Cari Jurnal Sinta, Tambah lewat DOI,
//    Isi manual (artikel/buku), select, validasi submit
//  - ParafraseLive: tab Proyek → select proyek → klik bab, Salin hasil
//  - NoveltyLive: tombol riwayat menjalankan pemetaan
//  - PenulisanLive: Ambil dari Proyek
//  - AsistenLive: Riwayat + Kirim
//  - PengaturanLive: Install sekarang
// Pemakaian: node scripts/uji-klik-tombol.mjs   (server :3000 harus hidup)
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://localhost:3000';
const EMAIL = process.env.EMAIL || 'andraexcell@gmail.com';
const PASS = process.env.PASS || '321palembang';

let lulus = 0, gagal = 0;
const cek = (nama, ya, info = '') => {
  console.log(`${ya ? 'LULUS' : 'GAGAL'}  ${nama}${info ? '  (' + info + ')' : ''}`);
  ya ? lulus++ : gagal++;
};
const tunggu = (ms) => new Promise((r) => setTimeout(r, ms));

/* --- login --- */
const res = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ email: EMAIL, password: PASS, 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  redirect: 'manual',
});
const cookie = (res.headers.getSetCookie?.() || []).map((c) => c.split(';')[0]).filter((c) => c.includes('session-token'));
if (!cookie.length) { console.log('GAGAL login, status', res.status); process.exit(1); }
console.log('login OK:', cookie[0].split('=')[0]);

const tmpPdf = path.resolve('tmp-uji.pdf');
fs.writeFileSync(tmpPdf, '%PDF-1.4\n% uji\n');

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
  defaultViewport: { width: 1280, height: 900, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
for (const c of cookie) {
  const [nama, ...sisa] = c.split('=');
  await page.setCookie({ name: nama, value: sisa.join('='), url: BASE, secure: true });
}
page.setDefaultTimeout(30000);
await page.evaluateOnNewDocument(() => {
  try { localStorage.setItem('mantra_info_update_seen', '1791392434119'); } catch {}
});
const dialog = { pesan: '' };
page.on('dialog', async (d) => { dialog.pesan = d.message(); await d.accept(); });

const buka = async (rute) => {
  await page.goto(BASE + rute, { waitUntil: 'networkidle2' });
  await tunggu(700);
};
const toastTeks = () => page.evaluate(() => {
  const s = document.querySelector('section[aria-label="Notifications alt+T"]');
  return s ? s.innerText.replace(/\s+/g, ' ').trim() : '';
});
// klik tombol/link berdasarkan teks (abaikan yang disabled)
const klikTeks = (t) => page.evaluate((t) => {
  const els = [...document.querySelectorAll('button,a,label')];
  const el = els.find((e) => !e.disabled && e.innerText.replace(/\s+/g, ' ').trim().includes(t));
  if (!el) throw new Error('tidak ada kontrol: ' + t);
  el.click();
  return el.innerText.replace(/\s+/g, ' ').trim();
}, t);
// klik kontrol DI DALAM cakupan selector tertentu (hindari tautan sidebar bernama mirip)
const klikDalam = (sel, t) => page.evaluate((sel, t) => {
  const els = [...document.querySelectorAll(sel)];
  const el = els.find((e) => !e.disabled && e.innerText.replace(/\s+/g, ' ').trim().includes(t));
  if (!el) throw new Error('tidak ada kontrol: ' + sel + ' ~ ' + t);
  el.click();
  return el.innerText.replace(/\s+/g, ' ').trim();
}, sel, t);
const tombolDisabled = (t) => page.evaluate((t) => {
  const els = [...document.querySelectorAll('button')];
  const el = els.find((e) => e.innerText.replace(/\s+/g, ' ').trim().includes(t));
  return el ? el.disabled : null;
}, t);
const adaTeks = (t) => page.evaluate((t) => document.body.innerText.replace(/\s+/g, ' ').includes(t), t);

/* ================= 1. CUSTOM ================= */
console.log('\n--- /dashboard/member/custom ---');
try {
  await buka('/dashboard/member/custom');
  // select gaya sitasi
  const selGaya = await page.evaluate(() => {
    const s = [...document.querySelectorAll('select')].find((x) => [...x.options].some((o) => o.value === 'Harvard'));
    if (!s) return false;
    s.value = 'Harvard';
    s.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  });
  await tunggu(400);
  cek('select Gaya sitasi mengirim toast', selGaya && (await toastTeks()).includes('Gaya sitasi'), await toastTeks());

  // isi judul lalu Mulai baru (dengan confirm)
  await page.type('#judul', 'UJI TOMBOL');
  await tunggu(200);
  await klikTeks('Mulai baru');
  await tunggu(600);
  const judulKosong = await page.$eval('#judul', (el) => el.value);
  cek('Mulai baru mengosongkan isian', judulKosong === '', `judul="${judulKosong}" | dialog="${dialog.pesan.slice(0, 40)}"`);

  // unggah berkas
  const inputFile = await page.$('input[type=file]');
  await inputFile.uploadFile(tmpPdf);
  await tunggu(600);
  const namaBerkasTampil = await adaTeks('tmp-uji.pdf');
  cek('unggah berkas menampilkan nama berkas', namaBerkasTampil);
  cek('tombol Baca skripsi aktif setelah berkas ada', (await tombolDisabled('Baca skripsi')) === false);

  // baca skripsi
  await klikTeks('Baca skripsi');
  await tunggu(400);
  const teksMembaca = await adaTeks('Membaca berkas');
  await tunggu(1600);
  const selesai = await adaTeks('Bab I terbaca selesai');
  cek('Baca skripsi menampilkan status membaca', teksMembaca);
  cek('Baca skripsi menandai selesai', selesai);
  cek('tombol Buat Proyek aktif setelah baca selesai', (await tombolDisabled('Buat Proyek')) === false);
} catch (e) { cek('custom (blok)', false, e.message); }

/* ================= 2. ARTIKEL SINTA ================= */
console.log('\n--- /dashboard/member/artikel-sinta/baru ---');
try {
  await buka('/dashboard/member/artikel-sinta/baru');
  // Cari Nama
  await page.type('#namaJurnal', 'Pendidikan');
  await tunggu(300);
  cek('tombol Cari Nama aktif', (await tombolDisabled('Cari Nama')) === false);
  await klikTeks('Cari Nama');
  await tunggu(1800);
  const panelJurnal = await adaTeks('Hasil pencarian jurnal');
  cek('Cari Nama menampilkan hasil jurnal', panelJurnal, (await toastTeks()).slice(0, 70));

  // Cari Jurnal Sinta (tema)
  await page.type('#scope', 'matematika');
  await tunggu(200);
  await klikTeks('Cari Jurnal Sinta');
  await tunggu(1800);
  const panelArtikel = await adaTeks('Artikel relevan');
  cek('Cari Jurnal Sinta menampilkan artikel relevan', panelArtikel);

  // Tambah lewat DOI
  const inputDoi = await page.$('input[aria-label="DOI referensi"]');
  await inputDoi.type('10.1234/uji.2024.1');
  await tunggu(200);
  await klikTeks('Tambah lewat DOI');
  await tunggu(500);
  cek('Tambah lewat DOI menambah sumber', await adaTeks('Sumber ditambahkan (1/10)'), await toastTeks());

  // Isi manual (artikel) & (buku)
  await klikTeks('Isi manual (artikel)');
  await tunggu(400);
  const dua = await adaTeks('(2/10)');
  await klikTeks('Isi manual (buku)');
  await tunggu(400);
  const tiga = await adaTeks('(3/10)');
  cek('Isi manual artikel & buku menambah sumber', dua && tiga);

  // select
  const selUbah = await page.evaluate(() => {
    const s = [...document.querySelectorAll('select')].find((x) => x.getAttribute('aria-label') === 'Target jumlah referensi');
    if (!s) return false;
    s.value = '40';
    s.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  });
  await tunggu(400);
  cek('select target referensi mengirim toast', selUbah && (await toastTeks()).includes('Target 40'), await toastTeks());

  // validasi submit (judul kosong)
  await klikTeks('Lanjut Generate');
  await tunggu(500);
  cek('submit menolak tanpa judul', (await toastTeks()).includes('judul artikel'), await toastTeks());
} catch (e) { cek('artikel-sinta (blok)', false, e.message); }

/* ================= 3. PARAFRASE ================= */
console.log('\n--- /dashboard/member/parafrase ---');
try {
  await page.goto(BASE + '/dashboard/member/parafrase', { waitUntil: 'networkidle2' });
  await tunggu(700);
  await page.evaluate(() => {
    const t = [...document.querySelectorAll('button[role=tab]')].find((b) => b.innerText.includes('Proyek'));
    if (t) t.click();
  });
  await tunggu(500);
  const selProyek = await page.$('select[aria-label="Pilih proyek"]');
  let babMuncul = false;
  if (selProyek) {
    const val = await page.evaluate((s) => {
      const opt = [...s.options].find((o) => o.value);
      if (!opt) return '';
      s.value = opt.value;
      s.dispatchEvent(new Event('change', { bubbles: true }));
      return opt.value;
    }, selProyek);
    await tunggu(600);
    babMuncul = await adaTeks('Bab I');
    cek('select proyek menampilkan daftar bab', !!val && babMuncul, 'proyekId=' + val);
  } else {
    cek('select proyek ada di tab Proyek', false);
  }
  if (babMuncul) {
    await page.evaluate(() => {
      const b = [...document.querySelectorAll('button')].find((x) => x.innerText.trim().startsWith('Bab I'));
      if (b) b.click();
    });
    await tunggu(2500);
    const hasilBab = await page.evaluate(() => document.body.innerText.includes('Salin') && !document.body.innerText.includes('Memparafrase Bab'));
    cek('klik bab menampilkan hasil parafrase', hasilBab);
  }
} catch (e) { cek('parafrase (blok)', false, e.message); }

/* ================= 4. NOVELTY ================= */
console.log('\n--- /dashboard/member/novelty ---');
try {
  await buka('/dashboard/member/novelty');
  const sebelum = await adaTeks('Peta novelty:');
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => x.innerText.includes('Pengaruh Promosi Jabatan'));
    if (b) b.click();
  });
  await tunggu(500);
  const sedang = await adaTeks('Memetakan artikel');
  await tunggu(1400);
  const sesudah = await adaTeks('Peta novelty:');
  cek('tombol riwayat novelty menjalankan pemetaan', !sebelum && sesudah, `loading=${sedang}`);
} catch (e) { cek('novelty (blok)', false, e.message); }

/* ================= 5. PENULISAN ================= */
console.log('\n--- /dashboard/member/penulisan ---');
try {
  await buka('/dashboard/member/penulisan');
  await klikTeks('Ambil dari Proyek');
  await tunggu(1500);
  cek('Ambil dari Proyek menampilkan panel', await adaTeks('Ambil dari proyek'));
} catch (e) { cek('penulisan (blok)', false, e.message); }

/* ================= 6. ASISTEN ================= */
console.log('\n--- /dashboard/member/asisten ---');
try {
  await buka('/dashboard/member/asisten');
  await klikDalam('header button', 'Riwayat');
  await tunggu(2000);
  const panelRiwayat = await page.evaluate(() => document.body.textContent.toUpperCase().includes('PERCAKAPAN TERSIMPAN'));
  cek('Riwayat membuka panel percakapan tersimpan', panelRiwayat);

  const ta = await page.$('textarea');
  if (ta) {
    await ta.type('Uji kirim pesan dari uji klik.');
    await tunggu(300);
    await page.click('button[aria-label="Kirim"]');
    await tunggu(9000);
    cek('Kirim menampilkan pesan di thread', await adaTeks('Uji kirim pesan dari uji klik'));
  } else cek('textarea asisten ada', false);
} catch (e) { cek('asisten (blok)', false, e.message); }

/* ================= 7. SETTINGS ================= */
console.log('\n--- /dashboard/member/settings ---');
try {
  await buka('/dashboard/member/settings');
  await klikTeks('Install sekarang');
  await tunggu(600);
  const t = await toastTeks();
  cek('Install sekarang memberi reaksi', t.length > 0, t.slice(0, 70));
} catch (e) { cek('settings (blok)', false, e.message); }

await browser.close();
try { fs.unlinkSync(tmpPdf); } catch {}
console.log(`\nRingkasan: ${lulus} lulus, ${gagal} gagal.`);
process.exit(gagal ? 1 : 0);