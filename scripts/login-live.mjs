// LOGIN LIVE mantrariset.com — jalan sekali, hasilnya dipakai perekam.
//
// Kenapa pakai browser "bersih" (bukan browser rekaman)?
//   Turnstile Cloudflare sering GAGAL di profil yang sudah dipakai mode otomatis
//   (.live-profile) — widget terus `failure_retry`. Di profil baru Turnstile lolos
//   dalam ~10-30 detik (cukup ditunggu, tidak perlu diklik).
//   Jadi: login di profil bersih -> cookie sesi disalin ke browser rekaman.
//
// Pakai:
//   node scripts/login-live.mjs
// Keluaran:
//   .data/live-cookies.json   (cookie sesi; dipakai otomatis oleh rekam-aktivitas-live.mjs)

import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const PROFIL = path.resolve('.live-login-profile');
const KELUARAN = path.resolve('.data/live-cookies.json');
const EMAIL = 'dedibusro5@gmail.com';
const PASS = '321penelitianku';
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));

fs.mkdirSync(path.dirname(KELUARAN), { recursive: true });

console.log('=== LOGIN LIVE mantrariset.com ===');
console.log('Profil bersih :', PROFIL);
console.log('Keluaran      :', KELUARAN);

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: false,
  userDataDir: PROFIL,
  args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1200,900', '--lang=id-ID'],
  defaultViewport: { width: 1200, height: 900 },
});
const page = (await browser.pages())[0];

try {
  await page.goto('https://mantrariset.com/login', { waitUntil: 'domcontentloaded', timeout: 60000 });

  // 1. Tunggu Turnstile selesai sendiri (auto). Sampai 60 detik.
  let token = 0;
  for (let i = 0; i < 30 && token <= 8; i++) {
    await tidur(2000);
    token = await page.evaluate(() => {
      const el = document.querySelector('[name="cf-turnstile-response"]');
      return el ? String(el.value || '').length : 0;
    });
    if (i % 3 === 0) console.log(`  menunggu Turnstile... ${(i + 1) * 2}s (token ${token})`);
  }
  if (token <= 8) {
    // coba pancing dengan klik widget
    await page.evaluate(() => {
      const f = document.querySelector('iframe[src*="challenges.cloudflare.com"]');
      if (f) f.scrollIntoView();
    });
    console.log('  Turnstile belum selesai; mencoba sekali lagi 20s...');
    for (let i = 0; i < 10 && token <= 8; i++) {
      await tidur(2000);
      token = await page.evaluate(() => {
        const el = document.querySelector('[name="cf-turnstile-response"]');
        return el ? String(el.value || '').length : 0;
      });
    }
  }
  console.log('  Token Turnstile:', token > 8 ? `OK (${token} char)` : 'GAGAL');

  // 2. Isi kredensial
  await page.click('#email', { clickCount: 3 });
  await page.type('#email', EMAIL, { delay: 30 });
  await page.click('#password', { clickCount: 3 });
  await page.type('#password', PASS, { delay: 30 });
  await tidur(400);

  // 3. Submit
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button[type="submit"]')].find((x) => /masuk/i.test(x.textContent || ''));
    if (b && !b.disabled) b.click();
    else {
      const f = document.querySelector('#password')?.closest('form');
      if (f) f.requestSubmit ? f.requestSubmit() : f.submit();
    }
  });

  try {
    await page.waitForFunction(() => !location.pathname.startsWith('/login'), { timeout: 25000 });
  } catch {
    await tidur(4000);
  }
  await tidur(3000);

  const url = page.url();
  const cuplik = await page.evaluate(() => (document.body?.innerText || '').replace(/\s+/g, ' ').slice(0, 300));
  console.log('  URL akhir :', url);
  console.log('  Cuplikan  :', cuplik);

  const cookies = await page.cookies('https://mantrariset.com');
  const nama = cookies.map((c) => c.name);
  const adaSesi = nama.some((n) => /session-token/.test(n));
  if (!adaSesi) {
    console.log('! Cookie sesi TIDAK ada — login gagal. Cookie yang didapat:', nama.join(', '));
    await browser.close();
    process.exit(2);
  }
  fs.writeFileSync(KELUARAN, JSON.stringify(cookies, null, 2));
  console.log('  Cookie tersimpan:', nama.join(', '));
  console.log('\nBERHASIL. Sekarang jalankan perekam: rekam-live.bat  (cookie akan dipasang otomatis)');
} finally {
  try { await browser.close(); } catch {}
}
