// Verifikasi artefak DOCX/PPTX: struktur ZIP + XML dasar
import JSZip from 'jszip';

const BASE = process.env.BASE || 'http://localhost:3000';
const PROYEK = '09dbb143-751e-4d62-a514-618c1f349816';

const body = new URLSearchParams({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis' }).toString();
const login = await fetch(BASE + '/api/auth/callback/credentials', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body, redirect: 'manual' });
const cookie = (login.headers.getSetCookie() || []).map((c) => c.split(';')[0]).join('; ');

async function unduh(path) {
  const r = await fetch(BASE + path, { headers: { cookie } });
  if (r.status !== 200) throw new Error(`${path} → HTTP ${r.status}`);
  return Buffer.from(await r.arrayBuffer());
}

const wajib = {
  docx: ['[Content_Types].xml', 'word/document.xml', '_rels/.rels', 'word/_rels/document.xml.rels', 'word/styles.xml'],
  pptx: ['[Content_Types].xml', 'ppt/presentation.xml', '_rels/.rels', 'ppt/slides/slide1.xml', 'ppt/slideMasters/slideMaster1.xml'],
};

let gagal = 0;
function periksa(nama, kondisi, info = '') {
  if (!kondisi) gagal++;
  console.log(`${kondisi ? 'OK  ' : 'GAGAL'} ${nama}${info ? ' — ' + info : ''}`);
}

function xmlTerlihatSah(teks) {
  if (!teks.trimStart().startsWith('<?xml')) return false;
  const tumpuk = [];
  const re = /<(\/?)([A-Za-z0-9:._-]+)([^>]*?)(\/?)>/g;
  let m;
  while ((m = re.exec(teks))) {
    const [, tutup, tag, atribut, mandiri] = m;
    if (mandiri || atribut.endsWith('/')) continue;
    if (tutup) { if (tumpuk.pop() !== tag) return false; } else tumpuk.push(tag);
  }
  return tumpuk.length === 0;
}

for (const [jenis, path] of [['docx', `/api/studio/${PROYEK}/docx`], ['pptx', '/api/ppt/ppt1/pptx']]) {
  const buf = await unduh(path);
  periksa(`${jenis}: unduh (${buf.length} bita)`, buf.length > 800);
  const zip = await JSZip.loadAsync(buf);
  const nama = Object.keys(zip.files);
  periksa(`${jenis}: entri ZIP = ${nama.length}`, nama.length >= wajib[jenis].length);
  for (const f of wajib[jenis]) periksa(`${jenis}: ada ${f}`, nama.includes(f));
  for (const f of nama.filter((n) => n.endsWith('.xml'))) {
    const teks = await zip.file(f).async('string');
    periksa(`${jenis}: XML sah ${f}`, xmlTerlihatSah(teks));
  }
}

console.log(gagal ? `\n${gagal} pemeriksaan gagal` : '\nSemua artefak DOCX/PPTX valid');
process.exitCode = gagal ? 1 : 0;