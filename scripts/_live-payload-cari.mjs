import fs from 'node:fs';
const f = process.argv[2] || 'docs/live-capture/live-studio-09dbb143.html';
const html = fs.readFileSync(f, 'utf8');
const kunci = ['referensi', 'daftarPustaka', 'katakunci', 'abstrak', 'setelan', 'depan', 'lampiran', 'lampiranBab', '__NEXT_DATA__', 'self.__next_f'];
for (const k of kunci) {
  const n = html.split(k).length - 1;
  console.log(k.padEnd(16), n);
}
const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
console.log('\njumlah script:', scripts.length);
scripts.forEach((s, i) => {
  const tanda = kunci.filter((k) => s.includes(k));
  if (tanda.length) console.log(`  #${i} len=${s.length} → ${tanda.join(',')}`);
});
// cari teks "ABSTRAK" di html untuk melihat apakah abstrak ada di db
const iAb = html.indexOf('Daftar Pustaka');
console.log('\ncuplikan sekitar "Daftar Pustaka":');
console.log(html.slice(Math.max(0, iAb - 600), iAb + 600).replace(/\s+/g, ' '));
