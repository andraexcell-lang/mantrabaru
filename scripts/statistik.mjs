import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const hitung = (d, pola) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((f) => {
    const p = path.join(d, f.name);
    if (f.isDirectory()) return hitung(p, pola);
    if (!pola.test(f.name)) return [];
    const isi = fs.readFileSync(p, 'utf8');
    return [{ p: path.relative(root, p), baris: isi.split('\n').length, kb: (Buffer.byteLength(isi) / 1024).toFixed(1) }];
  });

for (const [label, dir, pola] of [
  ['halaman app', 'src/app', /^page\.js$/],
  ['endpoint api', 'src/app', /^route\.js$/],
  ['layout', 'src/app', /^layout\.js$/],
  ['komponen', 'src/components', /\.jsx$/],
  ['server action', 'src/server/actions', /\.js$/],
  ['lib', 'src/lib', /\.js$/],
  ['seed', 'src/lib/seed', /\.js$/],
]) {
  const d = path.join(root, dir);
  if (!fs.existsSync(d)) continue;
  const b = hitung(d, pola);
  const total = b.reduce((n, x) => n + x.baris, 0);
  console.log(`${label.padEnd(15)} ${String(b.length).padStart(3)} berkas · ${String(total).padStart(5)} baris`);
}

const semua = hitung(path.join(root, 'src'), /\.(js|jsx|css)$/);
console.log(`\nsrc total       ${semua.length} berkas · ${semua.reduce((n, x) => n + x.baris, 0)} baris · ${(semua.reduce((n, x) => n + Number(x.kb), 0) / 1024).toFixed(2)} MB`);
const terbesar = [...semua].sort((a, b) => b.baris - a.baris).slice(0, 8);
console.log('\nberkas terpanjang:');
for (const t of terbesar) console.log(`  ${String(t.baris).padStart(5)} baris  ${t.p}`);