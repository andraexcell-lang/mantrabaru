import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const BASE = 'http://localhost:3000';
const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const PROYEK = '6f36b7fe-3156-45da-8907-df845d161421';
const DIR = '.data/mantra-word';

const tidur = (ms) => new Promise((r) => setTimeout(r, ms));

function versiTersimpan() {
  try {
    return fs.readdirSync(DIR).filter((f) => f.startsWith(PROYEK)).sort();
  } catch {
    return [];
  }
}

console.log('berkas versi SEBELUM uji:', JSON.stringify(versiTersimpan()));

const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });

const penting = [];
p.on('console', (m) => {
  const t = m.text();
  if (/onlyoffice|DocsAPI|documenteditor/i.test(t)) penting.push(`[console] ${t.slice(0, 220)}`);
});
p.on('response', (r) => {
  const u = r.url();
  if (u.includes('localhost:8080') || u.includes('/api/mantra-word/ds/')) {
    penting.push(`[res ${r.status()}] ${u.slice(0, 150)}`);
  }
});

// Masuk lewat API (Turnstile replika menerima token uji) supaya sesi masuk ke
// keranjang kue peramban.
await p.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
await p.evaluate(async () => {
  await fetch('/api/auth/callback/credentials', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'dedibusro5@gmail.com', password: '321penelitianku',
      'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/',
    }),
  });
});

await p.goto(`${BASE}/dashboard/member/studio/${ID}/word`, { waitUntil: 'domcontentloaded', timeout: 90000 });

// Tunggu bingkai Document Server muncul (maks 75 detik).
let ed = null;
for (let i = 0; i < 25; i += 1) {
  await tidur(3000);
  ed = p.frames().find((f) => f.url().includes('/web-apps/apps/documenteditor/main/index.html'));
  if (ed) break;
  if (i === 2) console.log('  ... menunggu editor (masih memuat)');
}

console.log('\nBINGKAI:', p.frames().map((f) => f.url().slice(0, 130)).join('\n          '));
if (!ed) {
  console.log('\nGAGAL: bingkai dokumenteditor tidak muncul.');
} else {
  console.log('\nbingkai editor:', ed.url().slice(0, 180));
  const info = await ed.evaluate(() => ({ judul: document.title, teks: (document.body.innerText || '').slice(0, 400) }));
  console.log('judul bingkai:', info.judul);
  console.log('teks awal   :', info.teks.replace(/\n+/g, ' | ').slice(0, 300));
  const galat = /Kesalahan|Error|security token|token keamanan/i.test(info.teks);
  console.log('pesan galat di editor?', galat);

  // Apakah isi naskah benar-benar termuat di editor?
  const adaIsi = /Pengaruh Motivasi|Budaya Organisasi|Dinas Pendidikan/i.test(info.teks);
  console.log('isi naskah terlihat di editor?', adaIsi);

  // Uji menyunting: klik area dokumen lalu ketik penanda.
  const penanda = `UJI-ONLYOFFICE-${Date.now().toString().slice(-6)}`;
  let terketik = false;
  try {
    await ed.evaluate(() => {
      const w = document.querySelector('#editor_sdk, .editor_sdk, #viewport') || document.body;
      const r = w.getBoundingClientRect();
      window.__titik = { x: Math.round(r.left + r.width * 0.35), y: Math.round(r.top + r.height * 0.35) };
    });
    const titik = await ed.evaluate(() => window.__titik);
    const bingkai = p.mainFrame() === ed ? null : (await ed.frameElement())?.boundingBox?.();
    void bingkai;
    // Klik lewat halaman utama: koordinat bingkai editor + titik relatif.
    const kotak = await (await ed.frameElement()).boundingBox();
    await p.mouse.click(kotak.x + titik.x, kotak.y + titik.y);
    await tidur(800);
    await p.keyboard.type(penanda, { delay: 60 });
    await tidur(2500);
    const teks2 = await ed.evaluate(() => (document.body.innerText || ''));
    terketik = teks2.includes(penanda);
    console.log('penanda terketik di dokumen?', terketik, '|', penanda);
  } catch (e) {
    console.log('uji menyunting gagal:', e.message);
  }

  await p.screenshot({ path: 'docs/live-capture/replika-word-onlyoffice.png', fullPage: false });
  console.log('tangkapan layar: docs/live-capture/replika-word-onlyoffice.png');

  // Simpan paksa (Ctrl+S) supaya Document Server memanggil callback kita.
  await p.keyboard.down('Control');
  await p.keyboard.press('KeyS');
  await p.keyboard.up('Control');
  console.log('Ctrl+S dikirim, menunggu callback simpan...');
  for (let i = 0; i < 12; i += 1) {
    await tidur(5000);
    const v = versiTersimpan();
    if (v.some((f) => !f.endsWith('-v1.docx'))) { console.log('  versi baru tersimpan:', JSON.stringify(v)); break; }
    if (i === 11) console.log('  belum ada versi baru. berkas:', JSON.stringify(v));
  }
}

console.log('\n--- jejak penting ---');
console.log(penting.slice(-25).join('\n'));
await p.close();
await b.disconnect();
