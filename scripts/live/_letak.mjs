// Tampilkan letak & isi aturan kustom (bukan utiliti tailwind hasil-arbitrer) di berkas CSS live.
import fs from 'node:fs';
const f = process.argv[2];
const pola = process.argv.slice(3);
const css = fs.readFileSync(f, 'utf8');
for (const p of pola) {
  let i = -1;
  const posisi = [];
  while ((i = css.indexOf(p, i + 1)) > -1) posisi.push(i);
  console.log(`\n### ${p} -> ${posisi.length} kali: ${posisi.join(', ')}`);
  if (posisi.length) {
    const a = posisi[0];
    console.log(css.slice(Math.max(0, a - 200), a + 600));
  }
}