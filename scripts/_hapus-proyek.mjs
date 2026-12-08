// Hapus satu proyek dari .data/db.json (dipakai untuk membatalkan proyek uji)
// Pakai: node scripts/_hapus-proyek.mjs <id-awalan>
import fs from 'node:fs';

const idAwal = process.argv[2] || '';
if (!idAwal) { console.error('pakai: node scripts/_hapus-proyek.mjs <id-awalan>'); process.exit(1); }

const berkas = '.data/db.json';
const db = JSON.parse(fs.readFileSync(berkas, 'utf8'));
const sebelum = db.proyek.length;
const kena = db.proyek.filter((p) => String(p.id).startsWith(idAwal));
db.proyek = db.proyek.filter((p) => !String(p.id).startsWith(idAwal));
fs.writeFileSync(berkas, JSON.stringify(db, null, 1));
console.log('hapus', kena.map((p) => p.id + ' | ' + String(p.judul).slice(0, 50)).join('\n'), '\nproyek', sebelum, '->', db.proyek.length);