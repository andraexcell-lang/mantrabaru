// Profil rata-rata per baris pada kolom AMAN (di luar kartu modal x 460..980 CSS)
// untuk menemukan batas bawah pita & garis pemisah pada live vs replika.
import sharp from 'sharp';

async function baris(sisi) {
  const f = `docs/live-capture/_vs-${sisi}-1440.png`;
  const { data, info } = await sharp(f).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, C = info.channels;
  const X = [];
  for (let x = 0; x < 440 * 2; x++) X.push(x);
  for (let x = 1000 * 2; x < W; x++) X.push(x);
  console.log(`\n===== ${sisi.toUpperCase()} (rata kolom aman x=0..440 & 1000..1440 CSS) =====`);
  let prev = null;
  for (let y = 76; y <= 300; y += 2) {
    let s = 0;
    for (const x of X) { const i = (y * W + x) * C; s += (data[i] + data[i + 1] + data[i + 2]) / 3; }
    const m = +(s / X.length).toFixed(1);
    const cs = `${y / 2}`.padStart(5);
    const tanda = prev === null ? '' : (m - prev >= 3 ? '  ^+' + (m - prev).toFixed(1) : (m - prev <= -3 ? '  v' + (m - prev).toFixed(1) : ''));
    if (tanda || y % 8 === 0) console.log(`y${cs}: ${m}${tanda}`);
    prev = m;
  }
}
await baris('live');
await baris('rep');
