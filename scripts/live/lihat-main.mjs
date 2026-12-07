// Lihat isi <main> sebuah capture live (untuk menyamakan replika byte-per-byte).
// Pemakaian: node scripts/live/lihat-main.mjs <nama-capture> [panjang] [--raw]
//   contoh: node scripts/live/lihat-main.mjs tentang 4000
//           node scripts/live/lihat-main.mjs dashboard__member__drillbit 2000 --raw
import fs from 'node:fs';
import path from 'node:path';

const DIR = 'docs/live-capture';
const name = process.argv[2];
if (!name) { console.error('pakai: node scripts/live/lihat-main.mjs <nama-capture> [panjang] [--raw]'); process.exit(1); }
const panjang = Number(process.argv[3]) || 3000;
const raw = process.argv.includes('--raw');
const f = path.join(DIR, name.endsWith('.html') ? name : name + '.html');
if (!fs.existsSync(f)) { console.error('tidak ada: ' + f); process.exit(1); }
let h = fs.readFileSync(f, 'utf8').replace(/<script[\s\S]*?<\/script>/gi, '');
const m = h.match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
let s = m ? m[1] : '(tanpa <main>)';
if (!raw) s = s.replace(/<svg[\s\S]*?<\/svg>/g, '<svg/>').replace(/\s+/g, ' ');
console.log(s.slice(0, panjang));
console.log('\n--- panjang main: ' + (m ? m[1].length : 0) + ' char | kelas: ' + (m ? (m[1].match(/class="/g) || []).length : 0));
