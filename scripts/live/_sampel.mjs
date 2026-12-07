// Sampel piksel banyak titik dari sebuah PNG + info dimensi.
// Jalankan: node scripts/live/_sampel.mjs <file.png> [--grid]
import fs from 'node:fs';
import { PNG } from 'pngjs';

const file = process.argv[2];
const grid = process.argv.includes('--grid');
const p = PNG.sync.read(fs.readFileSync(file));
const px = (x, y) => {
  const i = (p.width * y + x) << 2;
  return [p.data[i], p.data[i + 1], p.data[i + 2]];
};
console.log(`${file} -> ${p.width}x${p.height}`);
if (grid) {
  const xs = [3, 10, 100, 700, 1200, p.width - 5];
  const ys = [3, 20, 300, 1200, 2400, 3000, 4000, 5000, 6000, p.height - 5];
  for (const y of ys) {
    if (y >= p.height) continue;
    const baris = xs.filter((x) => x < p.width).map((x) => `${x}:${px(x, y).join(',')}`).join('  ');
    console.log(` y=${String(y).padStart(4)}  ${baris}`);
  }
} else {
  for (const arg of process.argv.slice(3)) {
    const [x, y] = arg.split(',').map(Number);
    if (x >= 0 && y >= 0 && x < p.width && y < p.height) console.log(` (${x},${y}) = ${px(x, y).join(',')}`);
  }
}
