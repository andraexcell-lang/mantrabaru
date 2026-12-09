// Peta ASCII area atas (pita) untuk gambar bersih: x sampel tiap 12 CSS px, y tiap 2 CSS px.
import sharp from 'sharp';

const f = process.argv[2];
const Y0 = +(process.argv[3] || 40), Y1 = +(process.argv[4] || 146);
const X0 = +(process.argv[5] || 60), X1 = +(process.argv[6] || 1440);
const SX = +(process.argv[7] || 12);
const { data, info } = await sharp(f).raw().toBuffer({ resolveWithObject: true });
const W = info.width, C = info.channels;
const ch = (v) => (v >= 244 ? ' ' : v >= 225 ? '.' : v >= 195 ? ':' : v >= 160 ? '+' : v >= 120 ? '*' : '#');
let kepala = '     ';
for (let x = X0; x < X1; x += SX) kepala += x % 60 < SX ? '|' : ' ';
console.log(kepala);
for (let y = Y0; y <= Y1; y += 2) {
  let baris = `${`${y}`.padStart(4)} `;
  for (let x = X0; x < X1; x += SX) {
    let s = 0, n = 0;
    for (let dx = 0; dx < SX * 2; dx += 2) { const i = ((y * 2) * W + (x * 2 + dx)) * C; if (x * 2 + dx < W) { s += (data[i] + data[i + 1] + data[i + 2]) / 3; n++; } }
    baris += ch(s / n);
  }
  console.log(baris);
}
