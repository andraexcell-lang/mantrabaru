// Uji dua fitur sisa: NavBawahAplikasi (PWA mobile) & floating toolbar seleksi teks Studio.
// Pemakaian: node scripts/uji-sisa.mjs   (server http://localhost:3000 harus hidup)
import puppeteer from 'puppeteer-core';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://localhost:3000';
const EMAIL = 'andraexcell@gmail.com';
const PASS = '321palembang';
let lulus = 0, gagal = 0;
const cek = (nama, ya, info = '') => {
  console.log(`${ya ? 'LULUS' : 'GAGAL'}  ${nama}${info ? '  (' + info + ')' : ''}`);
  ya ? lulus++ : gagal++;
};

/* --- login (sama seperti cek-halaman.mjs) --- */
const res = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ email: EMAIL, password: PASS, 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  redirect: 'manual',
});
const cookie = (res.headers.getSetCookie?.() || []).map((c) => c.split(';')[0]).filter((c) => c.includes('session-token'));
if (!cookie.length) {
  console.log('GAGAL login: cookie sesi tidak didapat', res.status);
  process.exit(1);
}
console.log('login OK:', cookie[0].split('=')[0]);

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
  defaultViewport: { width: 390, height: 844, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
for (const c of cookie) {
  const [nama, ...sisa] = c.split('=');
  await page.setCookie({ name: nama, value: sisa.join('='), url: BASE, secure: true });
}
page.setDefaultTimeout(30000);
// Info Update modal live muncul sekali per perangkat; tutup agar tidak menutupi klik uji.
await page.evaluateOnNewDocument(() => {
  try {
    localStorage.setItem('mantra_info_update_seen', '1791392434119');
  } catch {}
});
const tunggu = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- 1. NAV BAWAH PWA ---------- */
await page.goto(BASE + '/dashboard/member?pwa=1', { waitUntil: 'networkidle2' });
await tunggu(800);
const nav = await page.evaluate(() => {
  const el = document.querySelector('.mr-nav-aplikasi');
  if (!el) return { ada: false };
  const r = el.getBoundingClientRect();
  return {
    ada: true,
    posisi: getComputedStyle(el).position,
    bawah: Math.round(window.innerHeight - r.bottom),
    tinggi: Math.round(r.height),
    kelasHtml: document.documentElement.className,
    padBody: getComputedStyle(document.body).paddingBottom,
    item: [...el.querySelectorAll('a')].map((a) => a.getAttribute('href') + ':' + a.innerText.trim()),
  };
});
cek('nav bawah muncul di PWA (?pwa=1)', nav.ada);
if (nav.ada) {
  cek('nav menempel di bawah layar', nav.posisi === 'fixed' && nav.bawah === 0, `${nav.posisi}, jarak ${nav.bawah}px`);
  cek('tinggi nav 4rem (64px)', nav.tinggi === 64, nav.tinggi + 'px');
  cek('html dapat kelas mr-nav-bawah', nav.kelasHtml.includes('mr-nav-bawah'), nav.kelasHtml);
  cek('body diberi padding bawah 64px', nav.padBody === '64px', nav.padBody);
  cek('nav berisi 5 pintasan', nav.item.length === 5, nav.item.join(' | '));
}
await page.screenshot({ path: 'docs/live-capture/uji__nav-bawah-pwa.png' });

/* tanpa ?pwa=1 (browser biasa) nav TIDAK boleh muncul -> tetap sama dengan live */
await page.goto(BASE + '/dashboard/member', { waitUntil: 'networkidle2' });
await tunggu(600);
const tanpa = await page.evaluate(() => ({
  ada: !!document.querySelector('.mr-nav-aplikasi'),
  kelasHtml: document.documentElement.className,
}));
cek('browser biasa tetap tanpa nav (sama dengan live)', !tanpa.ada && !tanpa.kelasHtml.includes('mr-nav-bawah'));

/* ---------- 2. TOOLBAR SELEKSI TEKS STUDIO ---------- */
const ID = '8ee249b2-1f79-447c-afc6-97d503e85a24';
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto(BASE + '/dashboard/member/studio/' + ID, { waitUntil: 'networkidle2' });
await tunggu(1200);
// Halaman studio live membawa modal gate perpanjangan (fixed z>=50) yang menutupi klik.
// Sembunyikan overlay itu dulu (setara pengguna menutupnya) sebelum berinteraksi.
await page.evaluate(() => {
  document.querySelectorAll('div.fixed').forEach((el) => {
    if (parseInt(getComputedStyle(el).zIndex || '0', 10) >= 50) el.style.display = 'none';
  });
});
await tunggu(300);
const sebelum = await page.evaluate(() => !!document.querySelector('[role="toolbar"][aria-label="Alat teks terpilih"]'));
cek('toolbar tidak dirender sebelum ada seleksi', !sebelum);

const pilih = await page.evaluate(() => {
  const wadah = document.querySelector('[data-studio-naskah]');
  if (!wadah) return 'wadah tidak ada';
  const par = [...wadah.querySelectorAll('p')].find((p) => (p.textContent || '').trim().length > 60);
  if (!par) return 'paragraf tidak ada';
  par.scrollIntoView({ block: 'center' });
  const w = document.createTreeWalker(par, NodeFilter.SHOW_TEXT);
  const node = w.nextNode();
  const r = document.createRange();
  r.setStart(node, 0);
  r.setEnd(node, Math.min(node.textContent.length, 45));
  const s = window.getSelection();
  s.removeAllRanges();
  s.addRange(r);
  document.dispatchEvent(new Event('selectionchange'));
  return s.toString().trim();
});
await tunggu(500);
const tb = await page.evaluate(() => {
  const el = document.querySelector('[role="toolbar"][aria-label="Alat teks terpilih"]');
  if (!el) return { ada: false };
  const r = el.getBoundingClientRect();
  return {
    ada: true,
    tombol: [...el.querySelectorAll('button')].map((b) => b.getAttribute('aria-label')),
    x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width),
    diLayar: r.x >= 0 && r.y >= 0 && r.right <= window.innerWidth,
  };
});
cek('toolbar muncul setelah menyorot teks', tb.ada, 'teks="' + String(pilih).slice(0, 30) + '..."');
if (tb.ada) {
  cek('toolbar berisi 3 aksi', tb.tombol.length === 3, tb.tombol.join(' | '));
  cek('toolbar berada dalam layar', tb.diLayar, `${tb.x},${tb.y} ${tb.w}px`);
}

/* klik "Tanya AI" -> panel asisten terbuka & teks terisi */
if (tb.ada) {
  try {
    await page.click('[role="toolbar"][aria-label="Alat teks terpilih"] button[aria-label="Tanya AI tentang teks ini"]');
  } catch (e) {
    console.log('      (klik nyata gagal: ' + e.message.split('\n')[0] + ' -> pakai klik JS)');
    await page.evaluate(() => {
      document.querySelector('[role="toolbar"][aria-label="Alat teks terpilih"] button[aria-label="Tanya AI tentang teks ini"]')?.click();
    });
  }
  await tunggu(900);
  const panel = await page.evaluate(() => {
    const ta = document.querySelector('input[placeholder="Tulis pertanyaanmu…"]');
    return {
      buka: !!ta,
      nilai: ta ? ta.value.slice(0, 80) : null,
      toolbar: !!document.querySelector('[role="toolbar"][aria-label="Alat teks terpilih"]'),
    };
  });
  cek('klik Tanya AI membuka panel asisten', panel.buka);
  cek('teks terpilih terisi di panel', !!panel.nilai && panel.nilai.includes('Tolong jelaskan bagian berikut'), String(panel.nilai).slice(0, 50));
  cek('toolbar tertutup setelah aksi', !panel.toolbar);
  await page.screenshot({ path: 'docs/live-capture/uji__toolbar-studio.png' });
}

/* Escape menutup toolbar */
await page.goto(BASE + '/dashboard/member/studio/' + ID, { waitUntil: 'networkidle2' });
await tunggu(900);
await page.evaluate(() => {
  document.querySelectorAll('div.fixed').forEach((el) => {
    if (parseInt(getComputedStyle(el).zIndex || '0', 10) >= 50) el.style.display = 'none';
  });
});
await tunggu(300);
await page.evaluate(() => {
  const wadah = document.querySelector('[data-studio-naskah]');
  const par = [...wadah.querySelectorAll('p')].find((p) => (p.textContent || '').trim().length > 60);
  par.scrollIntoView({ block: 'center' });
  const n = document.createTreeWalker(par, NodeFilter.SHOW_TEXT).nextNode();
  const r = document.createRange();
  r.setStart(n, 0);
  r.setEnd(n, 20);
  const s = window.getSelection();
  s.removeAllRanges();
  s.addRange(r);
  document.dispatchEvent(new Event('selectionchange'));
});
await tunggu(300);
const adaSebelumEsc = await page.evaluate(() => !!document.querySelector('[role="toolbar"][aria-label="Alat teks terpilih"]'));
await page.keyboard.press('Escape');
await tunggu(300);
const adaSetelahEsc = await page.evaluate(() => !!document.querySelector('[role="toolbar"][aria-label="Alat teks terpilih"]'));
cek('Escape menutup toolbar', adaSebelumEsc && !adaSetelahEsc);

await browser.close();
console.log(`\nRingkasan: ${lulus} lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);