// Pretty-print isi <body> sebuah capture (untuk membaca chrome: nav/footer/sidebar).
// Pakai: node scripts/live/_ppbody.mjs <nama> [--kosongkan-main]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'docs', 'live-capture');
const nama = (process.argv[2] || '').replace(/\.html$/, '');
const kosongkan = process.argv.includes('--kosongkan-main');
let html = fs.readFileSync(path.join(DIR, nama + '.html'), 'utf8');
html = html.replace(/<script[\s\S]*?<\/script>/gi, '');
const m = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/);
let s = m ? m[1] : html;
if (kosongkan) s = s.replace(/<main\b[^>]*>([\s\S]*?)<\/main>/, '<main class="X-MAIN"></main>');
const out = s.replace(/<svg\b([^>]*)>[\s\S]*?<\/svg>/g, '<svg$1/>').replace(/></g, '>\n<').split('\n');
console.log('total baris', out.length);
for (const [i, l] of out.entries()) console.log(String(i).padStart(4), l);
