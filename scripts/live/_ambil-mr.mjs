// Ekstrak semua aturan CSS yang menyebut kelas kustom .mr-* dari berkas CSS live.
import fs from 'node:fs';
import path from 'node:path';
const dir = 'scripts/live/_css';
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.css'));
let out = '';
for (const f of files) {
  const css = fs.readFileSync(path.join(dir, f), 'utf8');
  const n = (css.match(/\.mr-[a-z0-9-]+/g) || []);
  console.log(`${f}: ${css.length} byte, ${n.length} sebutan .mr-, unik: ${[...new Set(n)].length}`);
}
// ambil blok aturan yang mengandung .mr-  (dari '{' sebelumnya ke '}' penyeimbang)
const kumpul = new Set();
for (const f of files) {
  const css = fs.readFileSync(path.join(dir, f), 'utf8');
  let i = -1;
  while ((i = css.indexOf('.mr-', i + 1)) > -1) {
    // cari awal aturan: tanda '{' sebelum i, lalu mulai selektor setelah '}' sebelumnya
    let b = css.lastIndexOf('{', i);
    if (b < 0) continue;
    let mulai = css.lastIndexOf('}', b) + 1;
    let d = 0;
    let j = b;
    for (; j < css.length; j++) {
      if (css[j] === '{') d++;
      else if (css[j] === '}') { d--; if (d === 0) break; }
    }
    kumpul.add(css.slice(mulai, j + 1).trim());
  }
}
out = [...kumpul].join('\n\n');
fs.writeFileSync('scripts/live/_mr.css', out);
console.log('\n--- ' + kumpul.size + ' aturan .mr- ditulis ke scripts/live/_mr.css (' + out.length + ' byte) ---');
console.log(out);
