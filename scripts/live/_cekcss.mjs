// Periksa apakah kelas utiliti tertentu ada di CSS hasil build replika.
import fs from 'node:fs';
import path from 'node:path';

const dir = '.next/static/css';
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.css')) : [];
let semua = '';
for (const f of files) semua += fs.readFileSync(path.join(dir, f), 'utf8');
console.log(files.length + ' berkas CSS build, total ' + semua.length + ' byte');
const cari = [
  '.aspect-\\[210\\/297\\]', 'aspect-ratio:210/297', '.min-w-\\[14rem\\]', '.max-w-\\[21cm\\]',
  '--hw-kanvas', '.mr-h1', '.mr-seksi', '.__variable_3ccf5d', '--font-jakarta', 'Inter,Inter Fallback',
  'font-family:var(--font-jakarta)',
];
for (const c of cari) {
  const i = semua.indexOf(c);
  console.log((i >= 0 ? 'ADA   ' : 'TIDAK ') + c + (i >= 0 ? '  -> ' + semua.slice(i, i + 90).replace(/\n/g, ' ') : ''));
}