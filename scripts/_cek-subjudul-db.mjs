import fs from 'fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
(p.bab || []).forEach((b) => {
  console.log('BAB', b.nomor, JSON.stringify(b.judul));
  (b.sub || []).forEach((s) => console.log('   [' + JSON.stringify(s.judul) + ']'));
});