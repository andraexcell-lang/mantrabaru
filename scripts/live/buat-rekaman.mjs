// Bangun rekaman halaman studio dari capture live -> public/rekaman/studio/<uuid>.html
// Isi yang direkam = SELURUH isi <main> capture (persis, termasuk komentar <!-- --> pemisah simpul teks).
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.resolve('docs/live-capture');
const OUT = path.resolve('public/rekaman/studio');
fs.mkdirSync(OUT, { recursive: true });

const files = fs.readdirSync(DIR).filter((f) => /^dashboard__member__studio__/.test(f) && f.endsWith('.html'));
const map = {};
for (const f of files) {
  const name = f.replace(/\.html$/, '');
  const uuid = name.replace(/^dashboard__member__studio__/, '');
  const html = fs.readFileSync(path.join(DIR, f), 'utf8');
  const m = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
  if (!m) { console.log('LEWAT (tanpa main):', name); continue; }
  const inner = m[1];
  fs.writeFileSync(path.join(OUT, uuid + '.html'), inner, 'utf8');
  map[uuid] = inner.length;
  console.log(uuid, '->', inner.length, 'byte');
}
// lengkapi dari capture alias (unduh = studio c79e4bc0)
fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(map, null, 2), 'utf8');
console.log('selesai:', Object.keys(map).length, 'rekaman');
