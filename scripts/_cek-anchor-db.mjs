import fs from 'node:fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
// kumpulkan semua konten (bab + lampiran + depan)
const teks = [];
for (const b of p.bab || []) for (const s of b.sub || []) teks.push(s.konten || '');
for (const s of p.lampiran?.sub || []) teks.push(s.konten || '');
for (const h of p.depan?.halaman || []) teks.push(h.konten || '');
const besar = teks.join('\n');
const polos = besar.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const anchor = [
  ['Slovin', 'rumus Slovin dengan tingkat kesalahan lima persen'],
  ['Pearson', 'Uji validitas menilai kemampuan setiap butir untuk mengukur aspek variabel'],
  ['Cronbach', 'Uji reliabilitas memeriksa konsistensi internal butir yang membentuk'],
  ['KS', 'Uji normalitas memeriksa distribusi residual model regresi'],
  ['VIF', 'Uji multikolinearitas memeriksa apakah motivasi kerja dan budaya organisasi memiliki hubungan linear'],
  ['Glejser', 'Uji heteroskedastisitas Glejser menilai apakah variasi residual berubah'],
  ['Regresi', 'Model regresi linear berganda mengestimasi hubungan motivasi kerja'],
  ['t', 'Uji t menilai pengaruh parsial setiap variabel bebas terhadap kinerja pegawai'],
  ['F', 'Uji F mengevaluasi pengaruh motivasi kerja dan budaya organisasi secara simultan'],
  ['R2', 'Koefisien determinasi menunjukkan proporsi variasi kinerja pegawai yang dapat diterangkan'],
];
for (const [nama, a] of anchor) console.log(`${polos.includes(a) ? 'ADA ' : 'MISS'} ${nama} :: ${a.slice(0, 50)}`);
