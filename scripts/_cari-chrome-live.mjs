import fs from 'node:fs';
const h = fs.readFileSync('docs/live-capture/fresh/dashboard__member__studio__09dbb143-751e-4d62-a514-618c1f349816.html', 'utf8');
for (const key of ['Selamat! Penelitian Anda sudah selesai', 'Saran data (tidak masuk naskah)', 'Datanya salah atau hasilnya kurang tepat', 'Lab Revisi Skripsi']) {
  const i = h.indexOf(key);
  console.log('\n=====', key, 'pos', i, '=====');
  if (i >= 0) console.log(h.slice(Math.max(0, i - 700), i + 500).replace(/\n/g, ' '));
}
