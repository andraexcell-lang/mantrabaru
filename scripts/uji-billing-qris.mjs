// Uji alur pembayaran QRIS di /dashboard/member/billing (tombol Top-up, Perpanjang,
// dan "Pilih <durasi>"). Membuktikan modal QR tampil, transaksi tercatat, simulasi
// pembayaran menambah kredit, dan pembatalan bekerja.
//
// PENTING: uji ini MENULIS data (transaksi + kredit + langganan). Selalu jalankan
// diikuti pemulihan .data/db.json + restart server, lalu cek-halaman.
//
// Pakai: node scripts/uji-billing-qris.mjs
import { readFileSync, copyFileSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const BASE = process.env.BASE || 'http://localhost:3000';
const EMAIL = process.argv[2] || 'dedibusro5@gmail.com';
const PASS = process.argv[3] || '321penelitianku';
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const hasil = [];
const cek = (label, lulus, extra = '') => {
  hasil.push({ label, lulus });
  console.log(`${lulus ? 'OK ' : 'XX '} ${label}${extra ? ' - ' + extra : ''}`);
};

const db = () => JSON.parse(readFileSync('.data/db.json', 'utf8'));

// Snapshot SEBELUM uji menulis apa pun, agar mudah dipulihkan:
//   copy /y .data\db.sebelum-qris.json .data\db.json   (lalu restart server)
copyFileSync('.data/db.json', '.data/db.sebelum-qris.json');

// 1. Login lewat API lalu pakai cookie di browser
const login = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST',
  redirect: 'manual',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: EMAIL, password: PASS, 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
});
const setCookies = (login.headers.getSetCookie ? login.headers.getSetCookie() : []).map((c) => c.split(';')[0]);
const sesi = setCookies.find((c) => /session-token=/.test(c));
cek('Login akun uji', !!sesi, `HTTP ${login.status}`);
if (!sesi) process.exit(1);
const namaCookie = sesi.slice(0, sesi.indexOf('='));
const nilaiCookie = sesi.slice(sesi.indexOf('=') + 1);

const sebelum = db();
const user = (sebelum.users || []).find((u) => u.email === EMAIL);
const saldoAwal = sebelum.kredit?.[user.id]?.saldo ?? 0;

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--window-size=1440,1000'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000 });
await page.setCookie({ name: namaCookie, value: nilaiCookie, domain: 'localhost', path: '/', secure: true });

const dialog = '[role="dialog"][aria-label="Pembayaran QRIS"]';
const klikTeks = async (teks) => {
  const ok = await page.evaluate((t) => {
    const b = [...document.querySelectorAll('button')].find((x) => (x.textContent || '').includes(t));
    if (!b) return false;
    b.click();
    return true;
  }, teks);
  if (!ok) throw new Error(`Tombol "${teks}" tidak ditemukan`);
};

try {
  // 2. Top-up
  await page.goto(BASE + '/dashboard/member/billing', { waitUntil: 'networkidle2' });
  cek('Halaman billing terbuka', (await page.title()) !== '');

  await klikTeks('Top-up');
  await page.waitForSelector(dialog, { timeout: 15000 });
  cek('Klik Top-up membuka modal QRIS', true);
  const qrOk = await page.evaluate((sel) => {
    const img = document.querySelector(sel + ' img');
    return !!img && /^data:image\/png;base64,/.test(img.getAttribute('src') || '');
  }, dialog);
  cek('Modal memuat gambar QR (data URL PNG)', qrOk);
  const teksModal = await page.$eval(dialog, (el) => el.innerText);
  cek('Modal menampilkan order id MR-', /MR-\d{8}-\d{4}/.test(teksModal));
  cek('Modal menampilkan nominal + kode unik', /Rp\s?[\d.]+/.test(teksModal) && /Kode unik/.test(teksModal));

  await klikTeks('Simulasikan bayar');
  await page.waitForFunction(
    (sel) => (document.querySelector(sel)?.innerText || '').includes('Pembayaran berhasil'),
    { timeout: 20000 },
    dialog,
  );
  cek('Simulasi bayar -> status berhasil', true);

  const setelahBayar = db();
  const trxTopup = (setelahBayar.transaksi || []).find((t) => t.userId === user.id && t.topupId === 'topup_kecil' && t.status === 'berhasil');
  cek('Transaksi top-up tersimpan berstatus berhasil', !!trxTopup, trxTopup?.orderId || '');
  const saldoSetelah = setelahBayar.kredit?.[user.id]?.saldo ?? 0;
  cek('Kredit bertambah 50', saldoSetelah === saldoAwal + 50, `${saldoAwal} -> ${saldoSetelah}`);
  const langgananAda = !!setelahBayar.langganan?.[user.id];
  cek('Masa aktif diperpanjang / langganan ada', langgananAda, langgananAda ? `sampai ${String(setelahBayar.langganan[user.id].sampai).slice(0, 10)}` : '');

  await klikTeks('Selesai');
  await page.waitForFunction((sel) => !document.querySelector(sel), { timeout: 10000 }, dialog);
  cek('Tombol Selesai menutup modal', true);

  // 3. Perpanjang -> Batalkan
  await page.goto(BASE + '/dashboard/member/billing', { waitUntil: 'networkidle2' });
  await klikTeks('Perpanjang');
  await page.waitForSelector(dialog, { timeout: 15000 });
  cek('Klik Perpanjang membuka modal QRIS', true);
  await klikTeks('Batalkan');
  await page.waitForFunction((sel) => !document.querySelector(sel), { timeout: 10000 }, dialog);
  const setelahBatal = db();
  const trxBatal = (setelahBatal.transaksi || []).find((t) => t.userId === user.id && t.topupId === 'perpanjang' && t.status === 'dibatalkan');
  cek('Batalkan menutup modal & status transaksi dibatalkan', !!trxBatal, trxBatal?.orderId || '');

  // 4. Paket: tombol "Pilih 3 Bulan" -> modal paket
  await page.goto(BASE + '/dashboard/member/billing', { waitUntil: 'networkidle2' });
  await klikTeks('Pilih 3 Bulan');
  await page.waitForSelector(dialog, { timeout: 15000 });
  const teksPaket = await page.$eval(dialog, (el) => el.innerText);
  cek('Tombol Pilih paket membuka modal QRIS', true);
  cek('Modal paket menyebut detail paket 3 Bulan', /3 Bulan/i.test(teksPaket), teksPaket.split('\n')[0] || '');
  const adaNominalPaket = /Rp\s?299\.\d{3}|Rp\s?450\.\d{3}/.test(teksPaket);
  cek('Nominal paket sesuai harga (299.000 / 450.000 + kode unik)', adaNominalPaket);
  await klikTeks('Batalkan');
  await page.waitForFunction((sel) => !document.querySelector(sel), { timeout: 10000 }, dialog);
  cek('Batalkan paket menutup modal', true);
} catch (e) {
  cek('Alur uji tidak error', false, e.message);
} finally {
  await browser.close();
}

const gagal = hasil.filter((h) => !h.lulus).length;
console.log(`\nRingkasan: ${hasil.length - gagal} lulus, ${gagal} gagal`);
console.log('\nPULIHKAN data uji sebelum cek-halaman:');
console.log('  copy /y .data\\db.sebelum-qris.json .data\\db.json');
console.log('  node scripts/set-kredit.mjs dedibusro5@gmail.com 5');
console.log('  lalu matikan :3000 dan "npm run start" (db di-cache di globalThis).');
process.exit(gagal ? 1 : 0);