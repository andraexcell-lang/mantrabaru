// Perbesar gambar kiriman user (2x, grayscale-ish) agar OCR Windows lebih akurat.
import sharp from 'sharp';
import fs from 'node:fs';

const daftar = process.argv.slice(2);
for (const f of daftar) {
  const out = f.replace(/\.[^.]+$/, '') + '-2x.png';
  const meta = await sharp(f).metadata();
  const skala = meta.width < 1200 ? 2 : 1;
  await sharp(f).resize({ width: meta.width * skala, kernel: 'lanczos3' }).png().toFile(out);
  fs.writeFileSync(out + '.txt', `${meta.width}x${meta.height} -> ${out} (skala ${skala})\n`);
  console.log(out, meta.width + 'x' + meta.height, 'skala', skala);
}
