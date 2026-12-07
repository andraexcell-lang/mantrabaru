// Uji KLIK nyata halaman publik yang baru di-re-capture (§7p): tiap tombol yang TERLIHAT harus bereaksi.
// Pakai: node scripts/uji-publik-klik.mjs   (server :3000 harus jalan)
//
// Cara ukur: snapshot = hash DOM penuh (<html>.outerHTML) + kelas <html> (tema gelap)
//            + jumlah toast/popover/dialog. Perubahan atribut/kelas (chip aktif, dark mode) ikut terdeteksi.
// Khusus: `beforeinstallprompt` sengaja diblokir di harness supaya tombol Install/Download
//         menempuh jalur fallback (toast petunjuk) — jalur inilah yang bisa diamati;
//         di browser nyata tombol itu menampilkan dialog instal native (juga bereaksi).
import puppeteer from 'puppeteer-core';

const BASE = process.env.BASE || 'http://localhost:3000';
const EDGE = process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const EMAIL = 'dedibusro5@gmail.com';
const PASS = '321penelitianku';

const HALAMAN = ['/coba', '/coba/skripsi', '/panduan', '/asisten', '/reset-password', '/reset-password?token=uji123', '/word-addin'];

const browser = await puppeteer.launch({ executablePath: EDGE, headless: true, args: ['--no-sandbox', '--disable-gpu'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });

// harness: blokir beforeinstallprompt agar jalur fallback PWA (toast) teramati
await page.evaluateOnNewDocument(() => {
  const asli = window.addEventListener;
  window.addEventListener = function (type, fn, opt) {
    if (type === 'beforeinstallprompt') return undefined;
    return asli.call(this, type, fn, opt);
  };
});

// login sekali (cookie ikut di context)
await page.goto(BASE + '/login', { waitUntil: 'domcontentloaded' });
await page.evaluate(async (email, password) => {
  await fetch('/api/auth/callback/credentials', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  });
}, EMAIL, PASS);

const SNAP = () => {
  const html = document.documentElement.outerHTML;
  let h = 5381;
  for (let i = 0; i < html.length; i++) h = ((h << 5) + h + html.charCodeAt(i)) | 0;
  return {
    url: location.href,
    kls: document.documentElement.className,
    hash: h,
    len: html.length,
    toast: document.querySelectorAll('[aria-label="Notifications alt+T"] > div > div').length,
    pop: document.querySelectorAll('[data-mr-popover]').length,
    dialog: document.querySelectorAll('[role="dialog"],[data-dialog]').length,
  };
};

const halSekarang = () => page.evaluate(() => location.pathname + location.search);

let total = 0, lulus = 0, lewat = 0, aktif = 0;
const gagal = [];

for (const rute of HALAMAN) {
  await page.goto(BASE + rute, { waitUntil: 'domcontentloaded' });
  await new Promise((r) => setTimeout(r, 900));
  const jumlah = (await page.$$('button:not([disabled])')).length;
  const hasil = [];
  let okHal = 0;

  for (let i = 0; i < jumlah; i++) {
    if ((await halSekarang()) !== rute) { // tombol sebelumnya memindah halaman → kembali
      await page.goto(BASE + rute, { waitUntil: 'domcontentloaded' });
      await new Promise((r) => setTimeout(r, 700));
    }
    const daftar = await page.$$('button:not([disabled])');
    const el = daftar[i];
    if (!el) { hasil.push(`   ??  tombol #${i} hilang`); continue; }

    const info = await el.evaluate((b) => {
      const r = b.getBoundingClientRect();
      const st = getComputedStyle(b);
      const terlihat = r.width > 0 && r.height > 0 && st.display !== 'none' && st.visibility !== 'hidden' && Number(st.opacity) > 0;
      // "sudah aktif" = state ARIA, atau chip dengan set kelas aktif PERSIS (border-brand-blue + bg-brand-blue/10 + text-brand-blue)
      const aktif = b.getAttribute('aria-checked') === 'true' || b.getAttribute('aria-pressed') === 'true' || b.getAttribute('aria-selected') === 'true'
        || (b.classList.contains('border-brand-blue') && b.classList.contains('bg-brand-blue/10') && b.classList.contains('text-brand-blue'));
      const label = (b.getAttribute('aria-label') || b.title || b.innerText || '(tanpa label)').trim().replace(/\s+/g, ' ').slice(0, 46);
      return { terlihat, aktif: !!aktif, label };
    }).catch(() => ({ terlihat: false, label: '(tak terbaca)' }));

    if (!info.terlihat) { lewat++; hasil.push(`   --  ${info.label} (tak terlihat — dilewati)`); continue; }
    if (info.aktif) { aktif++; okHal++; hasil.push(`   OK  ${info.label} (sudah aktif — no-op wajar)`); continue; }

    await el.evaluate((b) => b.scrollIntoView({ block: 'center' })).catch(() => {});
    const sebelum = await page.evaluate(SNAP);
    let klikOk = true;
    try { await el.click({ timeout: 2500 }); } catch {
      // tertutup overlay (mis. toast menumpuk) → klik via JS (tombol tetap terbukti terlihat)
      try { await el.evaluate((b) => b.click()); } catch { klikOk = false; }
    }
    await new Promise((r) => setTimeout(r, 700));
    const sesudah = await page.evaluate(SNAP);
    total++;
    const berubah = sesudah.url !== sebelum.url || sesudah.kls !== sebelum.kls || sesudah.hash !== sebelum.hash
      || sesudah.len !== sebelum.len || sesudah.toast !== sebelum.toast || sesudah.pop !== sebelum.pop || sesudah.dialog !== sebelum.dialog;
    if (klikOk && berubah) { lulus++; okHal++; hasil.push(`   OK  ${info.label}`); }
    else { gagal.push(`${rute} :: ${info.label} ${klikOk ? '(tanpa reaksi)' : '(gagal diklik)'}`); hasil.push(`   XX  ${info.label}`); }
  }
  console.log(`\n### ${rute} — ${jumlah} tombol (${okHal} ok)`);
  console.log(hasil.join('\n') || '   (tidak ada tombol)');
}

console.log(`\nRingkasan klik halaman publik: ${lulus}/${total} tombol terlihat bereaksi · ${aktif} sudah-aktif · ${lewat} dilewati (tak terlihat)`);
if (gagal.length) { console.log('Tidak bereaksi:'); gagal.forEach((g) => console.log(' -', g)); }
await browser.close();
process.exitCode = gagal.length ? 1 : 0;