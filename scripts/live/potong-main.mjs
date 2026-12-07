// Pakai: node scripts/live/potong-main.mjs <nama-capture> <mulai> [akhir]
import fs from 'node:fs';
import path from 'node:path';
const name = process.argv[2];
const mulai = Number(process.argv[3]) || 0;
const akhir = Number(process.argv[4]) || mulai + 3000;
let h = fs.readFileSync(path.join('docs/live-capture', name + '.html'), 'utf8').replace(/<script[\s\S]*?<\/script>/gi, '');
const m = h.match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
let s = m ? m[1] : h;
s = s.replace(/<svg[\s\S]*?<\/svg>/g, '<svg/>').replace(/\s+/g, ' ');
console.log(s.slice(mulai, akhir));
