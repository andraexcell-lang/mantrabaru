// Fraksi piksel 'tinta' (v<95) per baris, seluruh lebar — menemukan baris teks dokumen vs pita.
import sharp from 'sharp';

async function profil(berkas, label, y0, y1) {
  const { data, info } = await sharp(berkas).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, C = info.channels;
  console.log('==', label, W);
  for (let y = y0; y < y1; y++) {
    let tinta = 0;
    for (let x = 0; x < W; x++) { const i = (y * W + x) * C; if ((data[i] + data[i + 1] + data[i + 2]) / 3 < 95) tinta++; }
    const r = tinta / W;
    console.log(String(y).padStart(3), (r * 100).toFixed(2).padStart(6) + '%', '#'.repeat(Math.round(r * 80)));
  }
}
const b = 'docs/live-capture/';
await profil(b + '_vs-live-1440.png', 'LIVE', 76, 420);
await profil(b + '_vs-rep-1440.png', 'REPLIKA', 76, 420);
