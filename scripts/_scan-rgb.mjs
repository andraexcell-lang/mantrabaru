// Cetak RGB mentah per 2 CSS px (device 4px) dari y36..164 pada kolom aman
// (di luar kartu modal: kartu max-w-lg ~512px, terpusat -> hindari x 460..980).
import sharp from 'sharp';

const KOLOM = [40, 300, 430, 1040, 1240, 1420];

async function scan(sisi) {
  const f = `docs/live-capture/_vs-${sisi}-1440.png`;
  const { data, info } = await sharp(f).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, C = info.channels;
  const px = (x, y) => { const i = (y * W + x) * C; return `${data[i]},${data[i + 1]},${data[i + 2]}`; };
  console.log(`\n===== ${sisi.toUpperCase()} =====`);
  for (const xc of KOLOM) {
    const x = Math.min(xc * 2, W - 1);
    const baris = [];
    for (let y = 72; y <= 320; y += 4) baris.push(`y${y / 2}=${px(x, y)}`);
    console.log(`x=${xc}: ` + baris.join('  '));
  }
}
await scan('live');
await scan('rep');
