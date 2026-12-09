// Profil kolom gelap pada bilah status (menemukan posisi x tiap label) live vs replika.
import sharp from 'sharp';

async function profil(f, label) {
  const m = await sharp(f).metadata();
  const { data, info } = await sharp(f).greyscale().raw().toBuffer({ resolveWithObject: true });
  const kolom = [];
  for (let x = 0; x < info.width; x++) {
    let gelap = 0;
    for (let y = 6; y < info.height - 6; y++) if (data[y * info.width + x] < 190) gelap++;
    kolom.push(gelap);
  }
  // gabungkan kolom berisi teks (>=2 px gelap) menjadi blok, jaga jarak >= 6 px (DPR2 -> 3 css px)
  const blok = [];
  let mulai = -1, kosong = 0;
  for (let x = 0; x < kolom.length; x++) {
    if (kolom[x] >= 2) { if (mulai < 0) mulai = x; kosong = 0; }
    else if (mulai >= 0) { kosong++; if (kosong > 14) { blok.push([mulai / 2, (x - kosong) / 2]); mulai = -1; } }
  }
  if (mulai >= 0) blok.push([mulai / 2, kolom.length / 2]);
  // buang blok terlalu tipis (< 3 css px)
  const bersih = blok.filter(([a, b]) => b - a >= 3);
  console.log(`== ${label} (${m.width}x${m.height}) blok teks (css px):`);
  console.log('   ' + bersih.map(([a, b]) => `[${a.toFixed(0)}-${b.toFixed(0)}]`).join(' '));
  return bersih;
}

await profil('docs/live-capture/_vs-live-statusbar.png', 'live statusbar');
await profil('docs/live-capture/_vs-rep-statusbar.png', 'rep statusbar');
await profil('docs/live-capture/_vs-live-topbar.png', 'live topbar');
await profil('docs/live-capture/_vs-rep-topbar.png', 'rep topbar');
