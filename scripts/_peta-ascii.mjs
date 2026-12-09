// Peta ASCII kasar sebuah screenshot agar bisa "melihat" tata letak tanpa vision.
import sharp from 'sharp';

const f = process.argv[2];
const KOL = Number(process.argv[3] || 120);
const m = await sharp(f).metadata();
const baris = Math.round(KOL * (m.height / m.width) * 0.5); // karakter ~2x lebih tinggi dari lebar
const { data, info } = await sharp(f).greyscale().resize({ width: KOL, height: baris, kernel: "nearest" }).raw().toBuffer({ resolveWithObject: true });
const RAMP = ' .:-=+*#%@';
console.log(`${f} ${m.width}x${m.height} -> peta ${KOL}x${baris}`);
for (let y = 0; y < baris; y++) {
  let s = '';
  for (let x = 0; x < KOL; x++) {
    const v = data[y * KOL + x];
    const idx = Math.min(RAMP.length - 1, Math.floor((255 - v) / (256 / RAMP.length)));
    s += RAMP[idx];
  }
  console.log(s);
}
