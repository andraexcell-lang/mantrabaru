import fs from 'node:fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = (db.proyek || []).find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
if (!p) { console.log('proyek tidak ditemukan'); process.exit(0); }
const s = JSON.stringify(p);
const c = (re) => (s.match(re) || []).length;
console.log('judul:', p.judul);
console.log('<img      :', c(/<img/gi));
console.log('data:image:', c(/data:image/gi));
console.log('svg       :', c(/<svg/gi));
console.log('<figure   :', c(/<figure/gi));
console.log('bab       :', (p.bab || []).length, '| depan:', (p.depan?.halaman || []).length, '| lampiran:', (p.lampiran?.sub || []).length, '| referensi:', (p.referensi || []).length);
// distribusi img per bab/sub
for (const b of p.bab || []) {
  for (const [i, sub] of (b.sub || []).entries()) {
    const k = (String(sub.konten || '').match(/<img/gi) || []).length;
    if (k) console.log(`  BAB${b.nomor} sub${i + 1} "${sub.judul}": ${k} img`);
  }
}
for (const [i, sub] of (p.lampiran?.sub || []).entries()) {
  const k = (String(sub.konten || '').match(/<img/gi) || []).length;
  if (k) console.log(`  LAMPIRAN sub${i + 1} "${sub.judul}": ${k} img`);
}
