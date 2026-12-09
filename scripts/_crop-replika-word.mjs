import sharp from 'sharp';
const src = 'docs/live-capture/replika-word-baru-1440.png';
const jobs = [
  ['topbar', { left: 0, top: 0, width: 1440, height: 44 }, 2.0],
  ['ribbon', { left: 0, top: 40, width: 1440, height: 100 }, 1.6],
  ['statusbar', { left: 0, top: 855, width: 1440, height: 45 }, 2.0],
];
for (const [nama, box, skala] of jobs) {
  const out = `docs/live-capture/_rcrop-${nama}.png`;
  await sharp(src).extract(box).resize({ width: Math.round(box.width * skala) }).png().toFile(out);
  console.log('ok', out);
}
