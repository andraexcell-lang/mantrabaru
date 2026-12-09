import fs from 'node:fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
const b3 = p.bab.find((b) => String(b.nomor) === '3');
const s5 = b3.sub[4];
const k = String(s5.konten);
const i = k.indexOf('3.5.1');
console.log('idx 3.5.1:', i);
if (i >= 0) console.log(k.slice(i - 120, i + 260));
// cari semua kemunculan "3.5." dengan tag sekitarnya
for (const m of k.matchAll(/<[^>]+>([^<]*3\.5\.\d[^<]*)</g)) {
  console.log('---', m[0].slice(0, 140));
}
