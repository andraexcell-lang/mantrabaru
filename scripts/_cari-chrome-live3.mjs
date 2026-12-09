import fs from 'node:fs';
const h = fs.readFileSync('docs/live-capture/fresh/dashboard__member__studio__09dbb143-751e-4d62-a514-618c1f349816.html', 'utf8');
function dump(key, back, fwd, fromTag) {
  const i = h.indexOf(key);
  console.log('\n===== ' + key + ' pos ' + i + ' =====');
  if (i < 0) return;
  const s = fromTag ? h.lastIndexOf(fromTag, i) : Math.max(0, i - back);
  console.log(h.slice(s, i + fwd));
}
dump('Selamat! Penelitian Anda sudah selesai', 700, 900, '<div');
dump('Datanya salah atau hasilnya kurang tepat', 500, 900, '<div');
dump('Lab Revisi Skripsi', 300, 700, '<button');
dump('Saran data', 400, 400, '<');
