import fs from 'node:fs';
const h = fs.readFileSync('docs/live-capture/fresh/dashboard__member__studio__09dbb143-751e-4d62-a514-618c1f349816.html', 'utf8');
const needles = ['Latar Belakang</h3>', 'Identifikasi Masalah</h3>', 'Kisi-Kisi Penelitian</h3>', 'Daftar Pustaka</h2>', 'BAB <!-- -->I</span>'];
for (const key of needles) {
  const i = h.indexOf(key);
  console.log('\n=====', key, ' pos:', i, '=====');
  if (i >= 0) console.log(h.slice(Math.max(0, i - 500), i + 200));
}
