// Atur presence SSR di .data/db.json (untuk menguji indikator "N online").
// Pemakaian: node scripts/live/_setpresence.mjs [detikKeDepan]   (0 = kosongkan)
import fs from 'node:fs';
const f = '.data/db.json';
const db = JSON.parse(fs.readFileSync(f, 'utf8'));
const detik = Number(process.argv[2] ?? 3600);
if (!detik) db.presence = {};
else db.presence = { 'u-dedi': Date.now() + detik * 1000 };
fs.writeFileSync(f, JSON.stringify(db, null, 2));
console.log('presence =', JSON.stringify(db.presence));
