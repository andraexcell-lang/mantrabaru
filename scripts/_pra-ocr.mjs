// Pra-proses agresif untuk OCR: grayscale, normalisasi kontras, sharpen, upscale, lalu crop per pita.
import sharp from 'sharp';
import fs from 'node:fs';

const f = process.argv[2];
const meta = await sharp(f).metadata();
console.log('sumber', meta.width + 'x' + meta.height, meta.format);

const base = f.replace(/\.[^.]+$/, '');

// 1) versi grayscale-normal (3x)
await sharp(f)
  .resize({ width: meta.width * 3, kernel: 'lanczos3' })
  .grayscale().normalise().sharpen({ sigma: 1.2 })
  .png().toFile(`${base}-gray3x.png`);

// 2) versi threshold keras (2x)
await sharp(f)
  .resize({ width: meta.width * 2, kernel: 'lanczos3' })
  .grayscale().normalise().threshold(160)
  .png().toFile(`${base}-thr2x.png`);

// 3) pita-pita (grayscale 3x) untuk menemukan area berteks: bagi tinggi jadi 8 potong
const H = meta.height, W = meta.width;
for (let i = 0; i < 8; i++) {
  const top = Math.round((H / 8) * i);
  const h = Math.round(H / 8) + 20;
  await sharp(f).extract({ left: 0, top, width: W, height: Math.min(h, H - top) })
    .resize({ width: W * 3, kernel: 'lanczos3' })
    .grayscale().normalise().sharpen({ sigma: 1.2 })
    .png().toFile(`${base}-pita${i}.png`);
}

// 4) statistik kecerahan tiap pita
const statsAll = [];
for (let i = 0; i < 8; i++) {
  const s = await sharp(`${base}-pita${i}.png`).stats();
  statsAll.push(`pita${i}: R${s.channels[0].mean.toFixed(0)} G${s.channels[1] ? s.channels[1].mean.toFixed(0) : '-'} std${s.channels[0].stdev.toFixed(0)}`);
}
fs.writeFileSync(`${base}-stats.txt`, statsAll.join('\n'));
console.log(statsAll.join(' | '));
