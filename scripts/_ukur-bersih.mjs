// Ukur profil baris (rata + cacah gelap + cacah putih) pada gambar BERSIH (tanpa overlay).
import sharp from 'sharp';

const f = process.argv[2];
const X0 = +(process.argv[3] || 100), X1 = +(process.argv[4] || 1430);
const { data, info } = await sharp(f).raw().toBuffer({ resolveWithObject: true });
const W = info.width, C = info.channels;
console.log(`FILE ${f} (${W}x${info.height}) kolom CSS ${X0}..${X1}`);
const X = [];
for (let x = X0 * 2; x < X1 * 2 && x < W; x++) X.push(x);
let prev = null;
for (let y = 78; y <= 340; y += 2) {
  let s = 0, gelap = 0, putih = 0;
  for (const x of X) { const i = (y * W + x) * C; const v = (data[i] + data[i + 1] + data[i + 2]) / 3; s += v; if (v < 110) gelap++; if (v >= 250) putih++; }
  const m = s / X.length;
  const d = (m - (prev ?? m)).toFixed(1);
  const tanda = prev !== null && Math.abs(m - prev) >= 2.5 ? `  ${m > prev ? '+' : ''}${d}` : '';
  if (tanda || y % 8 === 0) {
    console.log(`y${`${y / 2}`.padStart(5)} rata=${m.toFixed(1).padStart(5)} gelap=${`${gelap}`.padStart(4)} putih=${`${putih}`.padStart(4)}${tanda}`);
  }
  prev = m;
}
