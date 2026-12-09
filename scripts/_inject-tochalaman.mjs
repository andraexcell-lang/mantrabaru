// Sisipkan tocHalaman (teks -> nomor) ke proyek di .data/db.json
import fs from 'fs';

const DB = '.data/db.json';
const ID = '6f36b7fe-3156-45da-8907-df845d161421';
const entri = JSON.parse(fs.readFileSync('docs/live-capture/_toc-live.json', 'utf8'));

const peta = {};
const dup = [];
for (const e of entri) {
  if (peta[e.teks] != null && peta[e.teks] !== e.hal) dup.push(e.teks);
  peta[e.teks] = e.hal;
}
console.log('entri:', entri.length, 'kunci unik:', Object.keys(peta).length, 'duplikat bentrok:', dup);

const db = JSON.parse(fs.readFileSync(DB, 'utf8'));
const p = (db.proyek || []).find((x) => x.id === ID);
if (!p) { console.error('proyek tak ditemukan'); process.exit(1); }
p.tocHalaman = peta;
fs.writeFileSync(DB, JSON.stringify(db, null, 2), 'utf8');
console.log('tocHalaman diset:', Object.keys(peta).length, 'kunci');
