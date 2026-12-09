// Cetak rata-rata & warna baris pada area bilah status (y 868..900) kedua gambar bersih.
import sharp from 'sharp';
for (const sisi of ['live', 'rep']) {
  const f = `docs/live-capture/_bersih-${sisi}-1440.png`;
  const { data, info } = await sharp(f).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, C = info.channels;
  console.log(`--- ${sisi} ---`);
  for (let y = 868; y <= 900; y++) {
    let s = 0, n = 0;
    for (let x = 200; x < 1400; x += 2) { const i = (y * 2 * W + x * 2) * C; s += (data[i] + data[i + 1] + data[i + 2]) / 3; n++; }
    console.log(`y${y}: ${(s / n).toFixed(1)}`);
  }
}
