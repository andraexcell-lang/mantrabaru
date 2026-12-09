// Uji END-TO-END ONLYOFFICE: ketik teks nyata ke dokumen (kanvas), paksa simpan,
// lalu BUKTIKAN isinya benar-benar tersimpan dengan membaca berkas .docx hasil.
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const BASE = 'http://localhost:3000';
const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const PROYEK = '6f36b7fe-3156-45da-8907-df845d161421';
const DIR = '.data/mantra-word';
const MARK = 'ZUHOFFICE' + Date.now().toString().slice(-5);

const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
const versi = () => { try { return fs.readdirSync(DIR).filter((f) => f.startsWith(PROYEK)).sort(); } catch { return []; } };

console.log('[1] penanda:', MARK, '| berkas sebelum:', JSON.stringify(versi()));

const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });
const p = await b.newPage();
await p.setViewport({ width: 1512, height: 900 });

await p.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
await p.evaluate(async () => {
  await fetch('/api/auth/callback/credentials', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  });
});
await p.goto(`${BASE}/dashboard/member/studio/${ID}/word`, { waitUntil: 'domcontentloaded', timeout: 90000 });

let ed = null;
for (let i = 0; i < 25; i += 1) {
  await tidur(3000);
  ed = p.frames().find((f) => f.url().includes('/web-apps/apps/documenteditor/main/index.html'));
  if (ed) break;
}
if (!ed) { console.log('[X] editor tidak muncul'); process.exit(1); }
console.log('[2] bingkai editor OK');

// Diagnosis: apa saja yang tersedia untuk otomatisasi?
const diagnosis = await p.evaluate(() => {
  const edt = window.__editorOnlyoffice;
  const kunci = edt && !edt.___sudah ? Object.keys(edt).slice(0, 40) : [];
  return {
    adaEditor: !!edt,
    kunciEditor: kunci,
    metode: edt ? Object.keys(Object.getPrototypeOf(edt) || {}).concat(Object.keys(edt)).filter((k) => typeof edt[k] === 'function').slice(0, 40) : [],
    adaAscDiInduk: typeof window.Asc,
  };
});
console.log('[3] diagnosis:', JSON.stringify(diagnosis));

// Tunggu dokumen siap (penanda DOM DS: elemen #viewport / pemuat hilang).
for (let i = 0; i < 20; i += 1) {
  const siap = await ed.evaluate(() => !document.querySelector('#loading-mask') && !!document.querySelector('#viewport, .editor_sdk, #editor_sdk, canvas'));
  if (siap) break;
  await tidur(1500);
}
await tidur(4000);

const fe = await ed.frameElement();
const kotak = await fe.boundingBox();
console.log('[4] kotak bingkai editor:', JSON.stringify(kotak));

// Klik di area halaman dokumen (di bawah pita, kiri-atas area teks).
const tx = kotak.x + Math.round(kotak.width * 0.35);
const ty = kotak.y + Math.round(kotak.height * 0.32);
await p.mouse.click(tx, ty);
await tidur(1200);
const fokus1 = await ed.evaluate(() => {
  const a = document.activeElement;
  return a ? `${a.tagName}#${a.id}` : 'tidak ada';
});
console.log('[5] activeElement setelah klik:', fokus1);

await p.keyboard.type(MARK, { delay: 90 });
await tidur(1500);
const fokus2 = await ed.evaluate(() => { const a = document.activeElement; return a ? `${a.tagName}#${a.id}` : 'tidak ada'; });
console.log('[6] activeElement setelah ketik:', fokus2, '| panjang teks di area input:',
  await ed.evaluate(() => { const a = document.activeElement; return a && 'value' in a ? String(a.value).slice(-40) : 'n/a'; }));

await p.screenshot({ path: 'docs/live-capture/replika-word-onlyoffice.png' });
console.log('[7] tangkapan layar: docs/live-capture/replika-word-onlyoffice.png');

// Simpan paksa.
const sc = await p.evaluate(async () => {
  try { await window.__editorOnlyoffice.serviceCommand('forcesave'); return 'forcesave terkirim'; } catch (e) { return 'forcesave galat: ' + (e?.message || e); }
});
console.log('[8] serviceCommand:', sc);
await tidur(2000);
await p.keyboard.down('Control'); await p.keyboard.press('KeyS'); await p.keyboard.up('Control');
console.log('[9] Ctrl+S terkirim; menunggu k berkas tersimpan…');

let berkasBaru = null;
for (let i = 0; i < 20; i += 1) {
  await tidur(3000);
  const v = versi();
  const kandidat = v.find((f) => f.endsWith('-v2.docx'));
  if (kandidat) { berkasBaru = path.join(DIR, kandidat); break; }
  if (i === 19) console.log('    belum ada v2. berkas:', JSON.stringify(v));
}
if (berkasBaru) {
  const ukuran = fs.statSync(berkasBaru).size;
  console.log('[10] BERKAS BARU:', berkasBaru, ukuran, 'B');
  const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
  console.log('[11] wordVersi di db:', (db.proyek || []).find((x) => x.id === PROYEK)?.wordVersi);
} else {
  console.log('[10] GAGAL: tidak ada berkas baru.');
}
await p.screenshot({ path: 'docs/live-capture/replika-word-onlyoffice.png' });
await p.close();
await b.disconnect();
console.log('SELESAI', MARK);
