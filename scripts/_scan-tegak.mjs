// Pemetaan perubahan warna VERTIKAL pada beberapa kolom (device px) untuk
// menetapkan batas-batas pita (tab row, baris alat, garis pemisah, area dokumen).
import sharp from 'sharp';
import fs from 'fs';

const B = 'docs/live-capture/';
const KOLOM = [20, 120, 300, 700, 1100, 1430]; // CSS x

async function scan(sisi) {
  const f = B + `_vs-${sisi}-1440.png`;
  const { data, info } = await sharp(f).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, C = info.channels;
  const px = (x, y) => { const i = (y * W + x) * C; return [data[i], data[i + 1], data[i + 2]]; };
  const rata = (a) => Math.round((a[0] + a[1] + a[2]) / 3);
  console.log(`\n=== ${sisi.toUpperCase()} (${W}x${H}) ===`);
  for (const xc of KOLOM) {
    const x = Math.min(xc * 2, W - 1);
    const out = [];
    let prev = rata(px(x, 0));
    out.push(`y0:${prev}`);
    for (let y = 1; y < Math.min(H, 320); y++) {
      const v = rata(px(x, y));
      if (Math.abs(v - prev) >= 12) {
        out.push(`y${(y / 2).toFixed(1)}:${v}`);
        prev = v;
      }
    }
    console.log(`x=${xc}CSS -> ${out.join(' ')}`);
  }
}
await scan('live');
await scan('rep');
