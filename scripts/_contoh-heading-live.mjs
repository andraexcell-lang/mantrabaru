import fs from 'node:fs';
const d = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const paras = [...d.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((m) => m[0]);
const teks = (p) => (p.match(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join('');
const target = ['KATA PENGANTAR', 'DAFTAR ISI', 'BAB I', 'DAFTAR PUSTAKA', 'LAMPIRAN', 'ABSTRAK', 'DAFTAR GAMBAR', 'DAFTAR TABEL'];
for (const t of target) {
  const p = paras.find((x) => teks(x).trim().startsWith(t));
  console.log(`\n### ${t}`);
  console.log(p ? p.replace(/<w:rFonts[^>]*>/g, '<w:rFonts/>').slice(0, 460) : '(tidak ditemukan)');
}
