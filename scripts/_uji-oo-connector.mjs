// Uji ONLYOFFICE Document Server lewat Automation API (connector).
// Tujuan: membuktikan dokumen benar-benar TERMUAT dan BISA DIUBAH, lalu
// disimpan (forcesave) sehingga berkas v2 muncul di .data/mantra-word.
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const BASE = 'http://localhost:3000';
const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const PROYEK = '6f36b7fe-3156-45da-8907-df845d161421';
const DIR = '.data/mantra-word';

const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
const versi = () => {
  try { return fs.readdirSync(DIR).filter((f) => f.startsWith(PROYEK)).sort(); } catch { return []; }
};

console.log('[1] berkas versi SEBELUM uji:', JSON.stringify(versi()));

const dbSebelum = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const pSebelum = (dbSebelum.proyek || []).find((x) => x.id === PROYEK);
console.log('[1] wordVersi sebelum:', pSebelum?.wordVersi, '| judul:', pSebelum?.judul?.slice(0, 60));

const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });

const jejak = [];
p.on('console', (m) => { const t = m.text(); if (/onlyoffice|DocsAPI|documenteditor|CSP|violat/i.test(t)) jejak.push(`[console] ${t.slice(0, 200)}`); });
p.on('response', (r) => { const u = r.url(); if (u.includes(':8080') || u.includes('/api/mantra-word/')) jejak.push(`[res ${r.status()}] ${u.slice(0, 140)}`); });

await p.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
await p.evaluate(async () => {
  await fetch('/api/auth/callback/credentials', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  });
});

console.log('[2] buka halaman Mode Word …');
await p.goto(`${BASE}/dashboard/member/studio/${ID}/word`, { waitUntil: 'domcontentloaded', timeout: 90000 });

let ed = null;
for (let i = 0; i < 25; i += 1) {
  await tidur(3000);
  ed = p.frames().find((f) => f.url().includes('/web-apps/apps/documenteditor/main/index.html'));
  if (ed) break;
}
if (!ed) { console.log('[X] bingkai dokumenteditor tidak muncul.'); console.log(jejak.slice(-20).join('\n')); process.exitCode = 1; }
else {
  console.log('[3] bingkai editor OK →', ed.url().slice(0, 150));

  // Tunggu objek editor dipaparkan.
  for (let i = 0; i < 40; i += 1) {
    const ada = await p.evaluate(() => !!window.__editorOnlyoffice);
    if (ada) break;
    await tidur(1000);
  }

  // Uji lewat Automation API.
  const hasil = await p.evaluate(async () => {
    const out = { potongan: [], cli: null, ci: null, panggilan: null, simpan: null };
    const edt = window.__editorOnlyoffice;
    if (!edt) { out.panggilan = 'window.__editorOnlyoffice TIDAK ADA'; return out; }
    out.cli = typeof edt.createConnector;
    out.ci = typeof edt.connect;
    let conn = null;
    try {
      conn = edt.createConnector ? await edt.createConnector() : await edt.connect();
      out.potongan.push('connector dibuat');
    } catch (e) { out.panggilan = 'connector gagal: ' + (e?.message || e); return out; }
    try {
      out.panggilan = await conn.callCommand(function () {
        const stempel = 'UJI-ONLYOFFICE-CONNECTOR-' + Date.now().toString().slice(-6);
        const d = Api.GetDocument();
        const info = { stempel: stempel, n: d.GetElementsCount(), awal: '' };
        try { info.awal = String(d.GetElement(0).GetText() || '').slice(0, 90); } catch (e) { info.awal = 'ERR:' + e.message; }
        const par = Api.CreateParagraph();
        par.AddText(' [' + stempel + ']');
        d.Push(par);
        info.sesudah = d.GetElementsCount();
        return JSON.stringify(info);
      });
    } catch (e) { out.panggilan = 'callCommand gagal: ' + (e?.message || e); }
    return out;
  });
  console.log('[4] Automation API:', JSON.stringify(hasil));

  // Paksa simpan (serviceCommand) supaya callback kita dipanggil.
  const simpan = await p.evaluate(async (jenis) => {
    const edt = window.__editorOnlyoffice;
    try {
      if (edt && typeof edt.serviceCommand === 'function') { await edt.serviceCommand(jenis); return 'serviceCommand ok'; }
      if (edt && typeof edt.downloadAs === 'function') { return 'tidak ada serviceCommand'; }
      return 'tidak ada serviceCommand';
    } catch (e) { return 'serviceCommand galat: ' + (e?.message || e); }
  }, 'forcesave');
  console.log('[5]', simpan);

  await p.screenshot({ path: 'docs/live-capture/replika-word-onlyoffice.png' });
  console.log('[6] tangkapan layar diperbarui: docs/live-capture/replika-word-onlyoffice.png');

  for (let i = 0; i < 15; i += 1) {
    await tidur(4000);
    const v = versi();
    if (v.some((f) => f.endsWith('-v2.docx'))) { console.log('[7] VERSI BARU TERBUKTI:', JSON.stringify(v), 'ukuran:', fs.statSync(`${DIR}/${v.find((f) => f.endsWith('-v2.docx'))}`).size); break; }
    if (i === 14) console.log('[7] belum ada v2. berkas:', JSON.stringify(v));
  }
  const dbSesudah = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
  console.log('[8] wordVersi sesudah:', (dbSesudah.proyek || []).find((x) => x.id === PROYEK)?.wordVersi);

  console.log('\n--- jejak penting (25 terakhir) ---');
  const penting = jejak.filter((j) => /mantra-word|callback|berkas/i.test(j) || /\[error\]|violat/i.test(j));
  console.log((penting.length ? penting : jejak).slice(-25).join('\n'));
}
await p.close();
await b.disconnect();
