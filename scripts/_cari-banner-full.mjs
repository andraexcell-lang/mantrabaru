import fs from 'node:fs';
const h = fs.readFileSync('docs/live-capture/fresh/dashboard__member__studio__09dbb143-751e-4d62-a514-618c1f349816.html', 'utf8');
const key = 'Selamat! Penelitian Anda sudah selesai';
const i = h.indexOf(key);
const start = h.lastIndexOf('<div', i);
// hitung div berimbang dari start
let depth = 0, j = start;
const re = /<div\b|<\/div>/g;
re.lastIndex = start;
let m;
while ((m = re.exec(h))) {
  if (m[0] === '</div>') { depth--; if (depth === 0) { j = re.lastIndex; break; } }
  else depth++;
}
console.log(h.slice(start, j));
