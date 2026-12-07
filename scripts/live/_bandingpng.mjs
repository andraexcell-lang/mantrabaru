// Banding piksel dua PNG dengan pencarian offset horizontal otomatis.
import fs from 'node:fs';
import { PNG } from 'pngjs';

const A = PNG.sync.read(fs.readFileSync(process.argv[2]));
const B = PNG.sync.read(fs.readFileSync(process.argv[3]));
const tinggiMaks = Number(process.argv[4] || 2400);

function hitung(w, h, ox, oy) {
  let beda = 0, total = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const xa = x + Math.max(0, ox), xb = x + Math.max(0, -ox);
      const ya = y + Math.max(0, oy), yb = y + Math.max(0, -oy);
      if (xa >= A.width || xb >= B.width || ya >= A.height || yb >= B.height) continue;
      const ia = (ya * A.width + xa) * 4;
      const ib = (yb * B.width + xb) * 4;
      const d = Math.abs(A.data[ia] - B.data[ib]) + Math.abs(A.data[ia + 1] - B.data[ib + 1]) + Math.abs(A.data[ia + 2] - B.data[ib + 2]);
      total++;
      if (d > 24) beda++;
    }
  }
  return { beda, total };
}

const w = Math.min(A.width, B.width) - 20;
const h = Math.min(A.height, B.height, tinggiMaks);
let terbaik = null;
for (let ox = 0; ox <= 20; ox += 1) {
  const r = hitung(w, h, ox, 0);
  const rasio = r.beda / r.total;
  if (!terbaik || rasio < terbaik.rasio) terbaik = { ox, ...r, rasio };
}
console.log(`A ${A.width}x${A.height} | B ${B.width}x${B.height}`);
console.log(`offset terbaik x=${terbaik.ox} | piksel beda ${terbaik.beda}/${terbaik.total} = ${(terbaik.rasio * 100).toFixed(2)}%`);

// peta baris berbeda pada offset terbaik
const baris = [];
for (let y = 0; y < h; y++) {
  let bedaBaris = 0;
  for (let x = 0; x < w; x++) {
    const xa = x + terbaik.ox;
    const ia = (y * A.width + xa) * 4;
    const ib = (y * B.width + x) * 4;
    const d = Math.abs(A.data[ia] - B.data[ib]) + Math.abs(A.data[ia + 1] - B.data[ib + 1]) + Math.abs(A.data[ia + 2] - B.data[ib + 2]);
    if (d > 24) bedaBaris++;
  }
  if (bedaBaris > w * 0.05) baris.push(y);
}
const rentang = [];
for (const y of baris) {
  const akhir = rentang[rentang.length - 1];
  if (akhir && y - akhir[1] <= 4) akhir[1] = y;
  else rentang.push([y, y]);
}
console.log('rentang baris beda >5% lebar:', rentang.slice(0, 30).map(([a, b]) => `${a}-${b}`).join(', ') || 'tidak ada');