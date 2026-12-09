// Potong pita lebar (bawah tab) untuk OCR: cari baris alat live.
import sharp from 'sharp';
const base = 'docs/live-capture/';
const REG = [['pita_bawah', 0, 88, 1440, 92], ['pita_luas', 0, 40, 1440, 150]];
for (const [nama, x, y, w, h] of REG) {
  for (const sisi of ['live', 'rep']) {
    const src = base + `_vs-${sisi}-1440.png`;
    const out = base + `_pc-${sisi}-${nama}.png`;
    await sharp(src).extract({ left: x * 2, top: y * 2, width: w * 2, height: h * 2 }).png().toFile(out);
  }
}
console.log('ok');
