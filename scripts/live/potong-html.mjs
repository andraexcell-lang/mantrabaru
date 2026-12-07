// Pakai: node scripts/live/potong-html.mjs <nama-capture> "<cari>" [sebelum] [sesudah]
import fs from 'node:fs';
import path from 'node:path';
const [name, cari, sebelum = '120', sesudah = '1200'] = process.argv.slice(2);
const h = fs.readFileSync(path.join('docs/live-capture', name + '.html'), 'utf8');
const i = h.indexOf(cari);
if (i < 0) { console.log('(tidak ditemukan)'); process.exit(0); }
console.log(h.slice(Math.max(0, i - Number(sebelum)), i + Number(sesudah)));
