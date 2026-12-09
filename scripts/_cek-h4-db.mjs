import fs from 'node:fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
const s = JSON.stringify(p);
for (const frasa of ['Teori yang Mendasari Motivasi Kerja', '2.1.1.1', 'Pengertian Motivasi Kerja', 'Dimensi Motivasi Kerja']) {
  console.log(s.includes(frasa) ? `ADA   ${frasa}` : `MISS  ${frasa}`);
}
// tampilkan konteks sekitar frasa pertama di konten 2.1
const b2 = p.bab.find((b) => String(b.nomor) === '2');
const k = String(b2.sub[0].konten);
const i = k.indexOf('Mendasari Motivasi Kerja');
console.log('\n=== konteks ===');
console.log(i < 0 ? '(tidak ada di 2.1)' : k.slice(Math.max(0, i - 220), i + 200));
