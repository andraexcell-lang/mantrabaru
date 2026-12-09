// Ekstrak 62 teks referensi dari live document.xml -> JSON array (plain, unescaped)
import fs from 'fs';

const xml = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const ps = [...xml.matchAll(/<w:p\b[^>]*>[\s\S]*?<\/w:p>/g)].map((m) => m[0]);

const teks = (p) => [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('');
const gaya = (p) => (p.match(/<w:pStyle w:val="([^"]+)"/) || [])[1] || '';

const unesc = (s) =>
  s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&');

// cari paragraf DAFTAR PUSTAKA
let start = -1;
for (let i = 0; i < ps.length; i++) {
  if (/^DAFTAR PUSTAKA$/i.test(teks(ps[i]).trim())) start = i;
}
console.log('DAFTAR PUSTAKA di paragraf index:', start, 'gaya:', gaya(ps[start]));

const hasil = [];
for (let i = start + 1; i < ps.length; i++) {
  const st = gaya(ps[i]);
  const t = teks(ps[i]);
  if (/^LAMPIRAN$/i.test(t.trim())) break;
  if (st === 'Heading1' || st === 'Heading2') break;
  // paragraf referensi: tanpa pStyle, ada teks
  if (t.trim() === '') continue;
  hasil.push(unesc(t));
}
console.log('jumlah referensi terekstrak:', hasil.length);
fs.writeFileSync('docs/live-capture/_ref-live.json', JSON.stringify(hasil, null, 2), 'utf8');
// tampilkan 6 pertama + 2 terakhir
hasil.slice(0, 6).forEach((h, i) => console.log(i + ':', h.slice(0, 150)));
console.log('...');
hasil.slice(-2).forEach((h, i) => console.log(hasil.length - 2 + i + ':', h.slice(0, 150)));
