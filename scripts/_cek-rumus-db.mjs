import fs from 'node:fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = (db.proyek || []).find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
const s = JSON.stringify(p);
const cek = (frasa) => console.log(`${s.includes(frasa) ? 'ADA ' : 'HILANG'} :: ${frasa}`);
cek('rxy menyatakan korelasi skor butir');
cek('Simbol α menunjukkan koefisien reliabilitas');
cek('D menyatakan selisih maksimum distribusi kumulatif');
cek('Rj² menunjukkan koefisien determinasi ketika satu variabel bebas diprediksi');
cek('e_i menunjukkan residual pengamatan ke-i');
cek('bi menyatakan koefisien regresi variabel ke-i');
cek('SSregresi menunjukkan jumlah kuadrat');
// tampilkan sub BAB3 di sekitar rumus
const b3 = (p.bab || []).find((b) => String(b.nomor) === '3');
if (b3) {
  for (const [i, sub] of (b3.sub || []).entries()) {
    const t = String(sub.konten || '');
    console.log(`BAB3 sub${i + 1}: ${sub.judul}  (${t.length} b) img=${(t.match(/<img/gi) || []).length} "rumus"=${(t.match(/rumus/gi) || []).length}`);
  }
}
