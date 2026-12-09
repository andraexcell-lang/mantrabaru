// Samakan stempel "Tersimpan · versi N · …" halaman Mode Word dengan live.
// Live (capture 09 Des ~00.58 WIB) menampilkan: "versi 1 · kemarin 04.09"
// → wordSnap = 08 Des 2026 04.09 WIB = 2026-12-07T21:09:00.000Z
import fs from 'node:fs';
const FILE = '.data/db.json';
const db = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
if (!p) { console.error('proyek tidak ditemukan'); process.exit(1); }
p.wordSnap = '2026-12-07T21:09:00.000Z';
p.wordVersi = Number(p.wordVersi) || 1;
fs.writeFileSync(FILE, JSON.stringify(db, null, 2));
console.log('wordSnap diset:', p.wordSnap, '| wordVersi:', p.wordVersi);
