// Profil per-baris (rata-rata terang) area atas halaman Mode Word untuk menemukan batas baris pita.
import sharp from 'sharp';

async function profil(berkas, label, y0, y1, x0, x1) {
  const { data, info } = await sharp(berkas).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, C = info.channels;
  console.log('==', label);
  let prev = null;
  for (let y = y0; y < y1; y++) {
    let s = 0, n = 0;
    for (let x = x0; x < x1; x++) {
      const i = (y * W + x) * C;
      s += (data[i] + data[i + 1] + data[i + 2]) / 3; n++;
    }
    const m = s / n;
    const d = prev === null ? 0 : m - prev;
    if (Math.abs(d) > 1.2 || y % 8 === 0) console.log(String(y).padStart(3), m.toFixed(1), (d >= 0 ? '+' : '') + d.toFixed(1));
    prev = m;
  }
}

const base = 'docs/live-capture/';
// x 0..2880 (penuh, DPR2). y bar 0..260.
await profil(base + '_vs-live-1440.png', 'LIVE (penuh)', 0, 200, 0, 2880);
await profil(base + '_vs-rep-1440.png', 'REPLIKA (penuh)', 0, 200, 0, 2880);
