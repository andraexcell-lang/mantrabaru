// Cacah piksel gelap (v<105) per baris device, pada kolom aman.
// Baris teks/ikon -> lonjakan cacah; baris garis pemisah -> cacah sangat tinggi merata.
import sharp from 'sharp';

async function go(sisi) {
  const f = `docs/live-capture/_vs-${sisi}-1440.png`;
  const { data, info } = await sharp(f).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, C = info.channels;
  const X = [];
  for (let x = 0; x < 440 * 2; x++) X.push(x);
  for (let x = 1000 * 2; x < W; x++) X.push(x);
  console.log(`\n===== ${sisi.toUpperCase()} =====  (cacah gelap & rata kolom aman)`);
  for (let y = 76; y <= 290; y += 2) {
    let gelap = 0, s = 0;
    for (const x of X) { const i = (y * W + x) * C; const v = (data[i] + data[i + 1] + data[i + 2]) / 3; if (v < 105) gelap++; s += v; }
    const rata = (s / X.length).toFixed(1);
    const bar = '#'.repeat(Math.min(60, Math.round((gelap / X.length) * 200)));
    console.log(`y${`${y / 2}`.padStart(5)} d=${`${gelap}`.padStart(4)} r=${rata.padStart(5)} ${bar}`);
  }
}
await go('live');
await go('rep');
