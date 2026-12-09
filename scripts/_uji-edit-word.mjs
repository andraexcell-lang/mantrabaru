// UJI FUNGSIONAL pita Mode Word: login -> buka halaman -> pilih teks naskah ->
// jalankan tombol pita (Tebal, Miring, Rata tengah, Poin, Jenis huruf) ->
// cek innerHTML berubah -> blur (simpan) -> reload -> cek perubahan bertahan.
import puppeteer from 'puppeteer-core';

const BASE = 'http://localhost:3000';
const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const URLW = `${BASE}/dashboard/member/studio/${ID}/word`;

// 1) Login lewat API -> ambil cookie sesi
const r0 = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  redirect: 'manual',
});
const rawCookies = (r0.headers.getSetCookie ? r0.headers.getSetCookie() : []);
const cookieStr = rawCookies.map((c) => c.split(';')[0]).join('; ');
console.log('login HTTP', r0.status, '| cookie:', cookieStr.slice(0, 34) + '...');

const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });
const p = await browser.newPage();
await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
for (const pair of cookieStr.split('; ')) {
  const i = pair.indexOf('='); if (i < 0) continue;
  const name = pair.slice(0, i), value = pair.slice(i + 1);
  await p.setCookie({ name, value, url: BASE + '/', secure: name.startsWith('__Secure-'), httpOnly: true, sameSite: 'Lax' }).catch(() => {});
}

await p.goto(URLW, { waitUntil: 'domcontentloaded', timeout: 60000 });
await p.waitForSelector('.naskah-a4[contenteditable="true"]', { timeout: 60000 }).catch(() => {});
await new Promise((r) => setTimeout(r, 2500));

const ada = await p.evaluate(() => document.querySelectorAll('.naskah-a4[contenteditable="true"]').length);
console.log('naskah editable ditemukan:', ada);
if (!ada) { console.log('GAGAL: tidak ada naskah editable'); process.exit(1); }

// Hitung <b>/<strong> awal halaman
const awalB = await p.evaluate(() => document.querySelectorAll('.naskah-a4 b, .naskah-a4 strong').length);

// 2) Uji satu perintah pita
async function ujiTombol(judul, sel) {
  const res = await p.evaluate((sel) => {
    const els = [...document.querySelectorAll('.naskah-a4[contenteditable="true"]')];
    const el = els.find((e) => e.textContent.trim().length > 40) || els[0];
    el.focus();
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let node, target = null;
    while ((node = tw.nextNode())) { if (node.textContent.trim().length > 8) { target = node; break; } }
    if (!target) return { err: 'tak ada text node' };
    const rng = document.createRange();
    rng.setStart(target, 0); rng.setEnd(target, Math.min(target.textContent.length, 40));
    const s = window.getSelection(); s.removeAllRanges(); s.addRange(rng);
    const before = el.innerHTML;
    const btn = document.querySelector(sel);
    if (!btn) return { err: 'tombol tak ada: ' + sel };
    btn.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
    btn.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    const after = el.innerHTML;
    return { changed: before !== after, before, after };
  }, sel);
  const ok = res.changed;
  console.log(`${ok ? 'OK ' : 'X  '} ${judul.padEnd(16)} ${res.err || ''} ${ok ? '' : '| sebelum==sesudah'}`);
  return res;
}

await ujiTombol('Tebal', 'button[title="Tebal"]');
await ujiTombol('Miring', 'button[title="Miring"]');
await ujiTombol('Garis bawah', 'button[title="Garis bawah"]');
await ujiTombol('Rata tengah', 'button[title="Rata tengah"]');
await ujiTombol('Poin', 'button[title="Poin"]');

// 3) Uji Combo Jenis huruf (select transparan)
const combo = await p.evaluate(() => {
  const els = [...document.querySelectorAll('.naskah-a4[contenteditable="true"]')];
  const el = els.find((e) => e.textContent.trim().length > 40) || els[0];
  el.focus();
  const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let node, target = null;
  while ((node = tw.nextNode())) { if (node.textContent.trim().length > 8) { target = node; break; } }
  const rng = document.createRange(); rng.setStart(target, 0); rng.setEnd(target, Math.min(target.textContent.length, 20));
  const s = window.getSelection(); s.removeAllRanges(); s.addRange(rng);
  const before = el.innerHTML;
  const sel = document.querySelector('select[aria-label="Jenis huruf"]');
  if (!sel) return { err: 'select jenis huruf tak ada' };
  sel.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
  sel.value = 'Arial';
  sel.dispatchEvent(new Event('change', { bubbles: true }));
  const after = el.innerHTML;
  return { changed: before !== after, after };
});
console.log(`${combo.changed ? 'OK ' : 'X  '} ${'Jenis huruf'.padEnd(16)} ${combo.err || ''}`);

const akhirB = await p.evaluate(() => document.querySelectorAll('.naskah-a4 b, .naskah-a4 strong').length);
console.log(`\n<b>/<strong> sebelum uji: ${awalB}  ->  setelah uji: ${akhirB}`);

// 4) Blur untuk memicu simpan (server action), lalu reload & cek bertahan
await p.evaluate(() => {
  const el = [...document.querySelectorAll('.naskah-a4[contenteditable="true"]')].find((e) => e.textContent.trim().length > 40);
  if (el) { el.blur(); document.body.focus?.(); }
});
await new Promise((r) => setTimeout(r, 3500));
await p.reload({ waitUntil: 'domcontentloaded', timeout: 60000 });
await p.waitForSelector('.naskah-a4[contenteditable="true"]', { timeout: 60000 }).catch(() => {});
await new Promise((r) => setTimeout(r, 2500));
const setelahReload = await p.evaluate(() => document.querySelectorAll('.naskah-a4 b, .naskah-a4 strong').length);
console.log(`<b>/<strong> setelah RELOAD: ${setelahReload}  (${setelahReload >= akhirB ? 'BERTAHAN' : 'HILANG -> simpan gagal'})`);

await p.close();
await browser.disconnect();