import fs from 'fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
const semua = [];
for (const b of p.bab || []) for (const s of b.sub || []) semua.push({ di: `bab ${b.nomor} / ${s.judul}`, konten: s.konten || '' });
(p.lampiran?.sub || []).forEach((s, i) => semua.push({ di: `lampiran L${i + 1}`, konten: s.konten || '' }));
let n = 0;
for (const s of semua) {
  for (const m of s.konten.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) {
    if (/^\s*(Tabel|Gambar)\b/i.test(m[1].replace(/<[^>]+>/g, ''))) { console.log('P  [' + s.di + '] ' + JSON.stringify(m[1]).slice(0, 220)); n++; }
  }
  for (const m of s.konten.matchAll(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/gi)) { console.log('FC [' + s.di + '] ' + JSON.stringify(m[1]).slice(0, 220)); n++; }
}
console.log('total', n);
