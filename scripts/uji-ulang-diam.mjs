// PASS-2: uji ulang HANYA tombol yang sebelumnya 'tidak ada perubahan terlihat'
// dengan snapshot yang lebih luas (ikut perubahan di luar <main>: menu akun, laci asisten,
// kelas tema pada <html>, popover/menu portal). Hasil memperbarui docs/uji-replika-edge/_hasil/*.json.
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const EDGE = process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = process.env.BASE || 'http://localhost:3000';
const EMAIL = process.env.EMAIL || 'dedibusro5@gmail.com';
const PASS = process.env.PASS || '321penelitianku';
const HDIR = path.resolve('docs/uji-replika-edge/_hasil');
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
const batas = (p, ms, fb) => Promise.race([p, new Promise((r) => setTimeout(() => r(fb), ms))]);
const T = Symbol('t');
const RUSAK = /hapus|keluar|logout|bayar|beli|batalkan|berhenti|nonaktif|putuskan|uninstall|setel ulang|reset|kosongkan|bersihkan/i;

const browser = await puppeteer.launch({ executablePath: EDGE, headless: false, protocolTimeout: 600000, args: ['--no-sandbox', '--start-maximized'], defaultViewport: null });
const page = (await browser.pages())[0] || (await browser.newPage());
await page.evaluateOnNewDocument(() => {
  try { localStorage.setItem('mantra_info_update_seen', '1'); } catch {}
  window.__toastTerakhir = '';
  window.addEventListener('mr-toast', (e) => { try { window.__toastTerakhir = (e.detail && e.detail.pesan) || ''; } catch {} });
  const asli = window.addEventListener;
  window.addEventListener = function (t, f, o) { if (t === 'beforeinstallprompt') return undefined; return asli.call(this, t, f, o); };
});
await page.goto(BASE + '/login', { waitUntil: 'domcontentloaded' });
await page.evaluate(async (email, password) => { await fetch('/api/auth/callback/credentials', { method: 'POST', headers: { 'Content-Type': 'application/json' }, redirect: 'manual', body: JSON.stringify({ email, password, 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }) }); }, EMAIL, PASS);
await page.goto(BASE + '/dashboard/member', { waitUntil: 'domcontentloaded' });
await tidur(1500);

const SNAP = () => page.evaluate(() => {
  const main = document.querySelector('main') || document.body;
  const str = document.documentElement.className + '|' + document.body.innerHTML;
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
  return {
    url: location.pathname + location.search,
    htmlClass: document.documentElement.className,
    hash: h, len: str.length,
    menu: document.querySelectorAll('[role="menu"],[role="dialog"],[data-mr-popover],[data-radix-popper-content-wrapper],[aria-modal="true"],dialog[open],[data-state="open"]').length,
    toast: window.__toastTerakhir || '',
  };
});

const esc = (s) => s.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
const cari = (teks) => page.evaluate((t) => {
  const lab = (x) => (x.getAttribute('aria-label') || x.getAttribute('title') || x.innerText || x.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70);
  const els = [...document.querySelectorAll('button, a[href], [role="button"], [role="menuitem"], select, summary')];
  const el = els.find((x) => lab(x) === t);
  return !!el;
}, teks);

const berkas = fs.readdirSync(HDIR).filter((f) => f.endsWith('.json'));
let diubah = 0, jadiReaksi = 0, tetapDiam = 0;
for (const f of berkas) {
  const p = JSON.parse(fs.readFileSync(path.join(HDIR, f), 'utf8'));
  const diam = p.baris.filter(([, fn]) => fn === 'tidak ada perubahan terlihat');
  if (!diam.length) continue;
  console.log(`\n### ${p.rute} (${diam.length} diuji ulang)`);
  await page.goto(BASE + p.rute, { waitUntil: 'domcontentloaded' });
  await tidur(1500);
  for (const row of diam) {
    const teks = row[0];
    if (RUSAK.test(teks)) continue;
    if ((await page.evaluate(() => location.pathname)) !== p.rute) { await page.goto(BASE + p.rute, { waitUntil: 'domcontentloaded' }); await tidur(1200); }
    if (!(await batas(cari(teks), 15000, false))) { console.log(`  – ${teks} :: (tidak hadir di DOM saat ulang)`); continue; }
    const before = await batas(SNAP(), 25000, T);
    if (before === T) { await page.goto(BASE + p.rute, { waitUntil: 'domcontentloaded' }); await tidur(1200); continue; }
    await batas(page.evaluate(() => { window.__toastTerakhir = ''; }), 8000, null);
    const ok = await batas(page.evaluate((t) => {
      const lab = (x) => (x.getAttribute('aria-label') || x.getAttribute('title') || x.innerText || x.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70);
      const el = [...document.querySelectorAll('button, a[href], [role="button"], [role="menuitem"], select, summary')].find((x) => lab(x) === t);
      if (!el) return false;
      el.scrollIntoView({ block: 'center' }); el.click(); return true;
    }, teks), 30000, T);
    if (ok === T) { await page.goto(BASE + p.rute, { waitUntil: 'domcontentloaded' }); await tidur(1200); continue; }
    await tidur(1000);
    const after = await batas(SNAP(), 25000, T);
    if (after === T) { await page.goto(BASE + p.rute, { waitUntil: 'domcontentloaded' }); await tidur(1200); continue; }
    let fn;
    if (after.url !== before.url) fn = `pindah halaman → ${after.url}`;
    else if (after.toast) fn = `pesan (toast): ${after.toast.slice(0, 80)}`;
    else if (after.menu > before.menu) fn = 'membuka menu/dialog/panel';
    else if (after.htmlClass !== before.htmlClass) fn = 'ganti tema terang/gelap';
    else if (after.hash !== before.hash) fn = after.len === before.len ? 'DOM berubah (status aktif berubah)' : `DOM berubah (${after.len - before.len >= 0 ? '+' : ''}${after.len - before.len} byte)`;
    else fn = 'tidak ada perubahan terlihat';
    if (fn !== 'tidak ada perubahan terlihat') { row[1] = fn; diubah++; jadiReaksi++; } else tetapDiam++;
    console.log(`  ${fn === 'tidak ada perubahan terlihat' ? '·' : '+'} ${teks} :: ${fn}`);
    // tutup apa pun yang terbuka
    await page.keyboard.press('Escape').catch(() => {});
    const btn = await page.$('[role="dialog"] [aria-label="Tutup"], [role="dialog"] button');
    if (btn) await btn.click().catch(() => {});
    await tidur(300);
  }
  fs.writeFileSync(path.join(HDIR, f), JSON.stringify(p, null, 1));
}
console.log(`\nSelesai pass-2: ${diubah} tombol kini terdeteksi bereaksi, ${tetapDiam} tetap tanpa perubahan.`);
await browser.close();
