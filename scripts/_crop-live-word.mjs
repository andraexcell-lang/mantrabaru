import sharp from 'sharp';
const src = 'docs/live-capture/live-word-now-1440.png';
const jobs = [
  ['ribbon', { left: 0, top: 40, width: 1440, height: 100 }, 1.6],
  ['ribbon2', { left: 0, top: 96, width: 1440, height: 80 }, 1.8],
  ['statusbar', { left: 0, top: 855, width: 1440, height: 45 }, 2.0],
  ['rightpanel', { left: 1080, top: 100, width: 360, height: 560 }, 1.6],
  ['topbar', { left: 0, top: 0, width: 1440, height: 44 }, 2.0],
];
for (const [nama, box, skala] of jobs) {
  const buf = await sharp(src).extract(box).resize({ width: Math.round(box.width * skala) }).png().toBuffer();
  const out = `docs/live-capture/_crop-${nama}.png`;
  await sharp(buf).toFile(out);
  console.log('ok', out);
}
