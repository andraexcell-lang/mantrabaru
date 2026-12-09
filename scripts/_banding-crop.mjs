// Banding visual: dimensi + rata-rata warna per pita horizontal untuk pasangan crop live vs replika.
import sharp from 'sharp';

const pairs = [
  ['topbar', 'docs/live-capture/_crop-topbar.png', 'docs/live-capture/_rcrop-topbar.png'],
  ['ribbon', 'docs/live-capture/_crop-ribbon.png', 'docs/live-capture/_rcrop-ribbon.png'],
  ['statusbar', 'docs/live-capture/_crop-statusbar.png', 'docs/live-capture/_rcrop-statusbar.png'],
];

async function pita(f, n = 8) {
  const m = await sharp(f).metadata();
  const out = [];
  for (let i = 0; i < n; i++) {
    const top = Math.round((m.height / n) * i);
    const h = Math.max(1, Math.round(m.height / n));
    const { data, info } = await sharp(f).extract({ left: 0, top, width: m.width, height: h }).raw().toBuffer({ resolveWithObject: true });
    const ch = info.channels;
    let r = 0, g = 0, b = 0, k = 0;
    for (let p = 0; p < data.length; p += ch * 7) { r += data[p]; g += data[p + 1]; b += data[p + 2]; k++; }
    out.push(`y${top}:${Math.round(r / k)},${Math.round(g / k)},${Math.round(b / k)}`);
  }
  return { w: m.width, h: m.height, out };
}

for (const [nama, L, R] of pairs) {
  const a = await pita(L), b = await pita(R);
  console.log(`== ${nama} | live ${a.w}x${a.h} | replika ${b.w}x${b.h}`);
  console.log('   live   ', a.out.join(' '));
  console.log('   replika', b.out.join(' '));
}
