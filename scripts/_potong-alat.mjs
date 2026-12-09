import sharp from 'sharp';
const b = 'docs/live-capture/';
// Pita bawah tab (dugaan baris alat) untuk live & replika, lebar penuh.
const REG = [['alat', 0, 64, 1440, 50], ['alatB', 0, 98, 1440, 34]];
for (const [nama, x, y, w, h] of REG) {
  for (const sisi of ['live', 'rep']) {
    await sharp(b + `_vs-${sisi}-1440.png`).extract({ left: x * 2, top: y * 2, width: w * 2, height: h * 2 })
      .resize({ width: w * 3, kernel: 'lanczos3' }).grayscale().normalise().sharpen({ sigma: 1 }).png()
      .toFile(b + `_alat-${sisi}-${nama}.png`);
  }
}
console.log('ok');
