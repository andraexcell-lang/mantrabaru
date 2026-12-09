// Menghasilkan src/lib/rumus-katalog.js dari gambar rumus live (img03..img12)
import fs from 'node:fs';

const dir = 'docs/live-capture/_dxm/live-media';
const peta = [
  ['slovin', 'img03.png', 'rumus Slovin dengan tingkat kesalahan lima persen'],
  ['pearson', 'img04.png', 'Uji validitas menilai kemampuan setiap butir untuk mengukur aspek variabel'],
  ['cronbach', 'img05.png', 'Uji reliabilitas memeriksa konsistensi internal butir yang membentuk'],
  ['kolmogorov', 'img06.png', 'Uji normalitas memeriksa distribusi residual model regresi'],
  ['vif', 'img07.png', 'Uji multikolinearitas memeriksa apakah motivasi kerja dan budaya organisasi memiliki hubungan linear'],
  ['glejser', 'img08.png', 'Uji heteroskedastisitas Glejser menilai apakah variasi residual berubah'],
  ['regresi', 'img09.png', 'Model regresi linear berganda mengestimasi hubungan motivasi kerja'],
  ['uji-t', 'img10.png', 'Uji t menilai pengaruh parsial setiap variabel bebas terhadap kinerja pegawai'],
  ['uji-f', 'img11.png', 'Uji F mengevaluasi pengaruh motivasi kerja dan budaya organisasi secara simultan'],
  ['determinasi', 'img12.png', 'Koefisien determinasi menunjukkan proporsi variasi kinerja pegawai yang dapat diterangkan'],
];
const baris = [];
for (const [nama, berkas, kunci] of peta) {
  const b64 = fs.readFileSync(`${dir}/${berkas}`).toString('base64');
  baris.push(`  {\n    nama: ${JSON.stringify(nama)},\n    kunci: ${JSON.stringify(kunci)},\n    tipe: 'png',\n    data: '${b64}',\n  },`);
}
const isi = `// ============================================================================
// KATALOG RUMUS STATISTIK
// Gambar rumus yang disisipkan otomatis oleh "Unduh Word" mantrariset.com pada
// sub-bab metode penelitian. Disalin identik dari DOCX live (sha1 sama).
// Dipakai oleh docx-naskah.js: setelah paragraf yang memuat "kunci", gambar
// rumus disisipkan sebagai gambar inline (drawing).
// ============================================================================
export const KATALOG_RUMUS = [
${baris.join('\n')}
];
`;
fs.writeFileSync('src/lib/rumus-katalog.js', isi);
console.log('ditulis src/lib/rumus-katalog.js :', fs.statSync('src/lib/rumus-katalog.js').size, 'b');
