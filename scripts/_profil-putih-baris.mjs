// Fraksi piksel 'putih' (v>=124) per baris seluruh lebar — menemukan tepi atas halaman dokumen.
import sharp from 'sharp';

async function profil(berkas, label, y0, y1) {
  const { data, info } = await sharp(berkas).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, C = info.channels;
  console.log('==', label);
  for (let y = y0; y < y1; y++) {
    let putih = 0;
    for (let x = 0; x < W; x++) { const i = (y * W + x) * C; if ((data[i] + data[i + 1] + data[i + 2]) / 3 >= 124) putih++; }
    const r = putih / W;
    console.log(String(y).padStart(3), (r * 100).toFixed(1).padStart(5) + '%', '#'.repeat(Math.round(r * 80)));
  }
}
const b = 'docs/live-capture/';
await profil(b + '_vs-live-1440.png', 'LIVE', 80, 340);
await profil(b + '_vs-rep-1440.png', 'REPLIKA', 80, 340);
