// Ekstrak entri TOC live (teks -> nomor halaman) untuk DAFTAR ISI/GAMBAR/TABEL
import fs from 'fs';

const xml = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const ps = [...xml.matchAll(/<w:p\b[^>]*>[\s\S]*?<\/w:p>/g)].map((m) => m[0]);

const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const T = /<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g;
const teksArr = (p) => [...p.matchAll(T)].map((x) => unesc(x[1]));
const teksP = (p) => teksArr(p).join('');
const gaya = (p) => (p.match(/<w:pStyle w:val="([^"]+)"/) || [])[1] || '';

const entri = [];
let bagian = '';
for (let i = 0; i < ps.length; i++) {
  const st = gaya(ps[i]);
  const arr = teksArr(ps[i]);
  const t = arr.join('');
  if (st === 'Heading1') {
    const jud = t.trim();
    if (/^DAFTAR ISI$/i.test(jud)) bagian = 'isi';
    else if (/^DAFTAR GAMBAR$/i.test(jud)) bagian = 'gambar';
    else if (/^DAFTAR TABEL$/i.test(jud)) bagian = 'tabel';
    else bagian = '';
    continue;
  }
  if (!bagian) continue;
  if (st === 'TOC1' || st === 'TOC2' || st === 'TableofFigures') {
    // buang fragmen instr TOC bila ada pada w:t (jarang)
    const bersih = arr.filter((x) => !/^TOC /.test(x));
    if (!bersih.length) continue;
    const hal = bersih[bersih.length - 1].trim();
    const teks = bersih.slice(0, -1).join('').trim();
    entri.push({ bagian, gaya: st, teks, hal });
  }
}
console.log('total entri:', entri.length);
for (const b of ['isi', 'gambar', 'tabel']) console.log(b, entri.filter((e) => e.bagian === b).length);
fs.writeFileSync('docs/live-capture/_toc-live.json', JSON.stringify(entri, null, 1), 'utf8');
entri.slice(0, 12).forEach((e) => console.log(JSON.stringify(e)));
console.log('...');
entri.filter((e) => e.bagian === 'gambar').forEach((e) => console.log(JSON.stringify(e)));
