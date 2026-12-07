// Pindai warna per baris (langkah tertentu) pada beberapa kolom, untuk memahami tata letak render.
import fs from 'node:fs';
import { PNG } from 'pngjs';
const file = process.argv[2];
const langkah = Number(process.argv[3] || 80);
const kolom = (process.argv[4] || '3,700,1420').split(',').map(Number);
const p = PNG.sync.read(fs.readFileSync(file));
const px = (x, y) => { const i = (p.width * y + x) << 2; return `${p.data[i]},${p.data[i + 1]},${p.data[i + 2]}`; };
console.log(`${file} ${p.width}x${p.height}`);
console.log('y'.padStart(6), kolom.map((k) => ('x' + k).padStart(12)).join(''));
for (let y = 0; y < p.height; y += langkah) {
  console.log(String(y).padStart(6), kolom.map((k) => px(Math.min(k, p.width - 1), y).padStart(12)).join(''));
}
const yAkhir = p.height - 1;
console.log(String(yAkhir).padStart(6), kolom.map((k) => px(Math.min(k, p.width - 1), yAkhir).padStart(12)).join(''));