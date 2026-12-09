// Profil per-baris gambar Mode Word: cari baris yang memuat 'tinta' (bukan latar) di area pita.
import sharp from 'sharp';

async function profil(berkas, label) {
  const { data, info } = await sharp(berkas).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, C = info.channels;
  console.log('==', label, W + 'x' + H);
  for (let y = 40; y < Math.min(160, H); y++) {
    let tinta = 0, terang = 0;
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * C;
      const v = (data[i] + data[i + 1] + data[i + 2]) / 3;
      if (v < 150) tinta++;
      if (v > 200) terang++;
    }
    const rasio = tinta / W;
    console.log(String(y).padStart(3), 'tinta', (rasio * 100).toFixed(1).padStart(5) + '%', '#'.repeat(Math.round(rasio * 60)));
  }
}

const base = 'docs/live-capture/';
await profil(base + '_vs-live-1440.png', 'LIVE');
await profil(base + '_vs-rep-1440.png', 'REPLIKA');
