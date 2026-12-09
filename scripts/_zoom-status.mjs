// Zoom potongan tertentu untuk OCR: bilah status (bagian kiri/tengah) & judul bilah atas.
import sharp from 'sharp';

const OUT = 'docs/live-capture';
const tugas = [
  // [nama, sumber, left, top, w, h, skala]
  ['status-kiri', 'statusbar', 0, 0, 420, 44, 3],
  ['status-tengah', 'statusbar', 380, 0, 420, 44, 3],
  ['status-kanan', 'statusbar', 800, 0, 640, 44, 3],
  ['judul', 'topbar', 0, 0, 720, 44, 3],
];
for (const [nama, dasar, left, top, w, h, skala] of tugas) {
  for (const sisi of ['live', 'rep']) {
    const src = `${OUT}/_vs-${sisi}-1440.png`;
    const y = dasar === 'statusbar' ? 856 : 0;
    await sharp(src)
      .extract({ left: (left) * 2, top: (y + top) * 2, width: w * 2, height: h * 2 })
      .resize({ width: w * 2 * skala, kernel: 'lanczos3' })
      .grayscale().normalise().sharpen({ sigma: 1 })
      .png().toFile(`${OUT}/_zoom-${sisi}-${nama}.png`);
  }
}
console.log('zoom selesai');
