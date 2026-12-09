import fs from 'fs';
const berkas = '.data/db.json';
const db = JSON.parse(fs.readFileSync(berkas, 'utf8'));
const proyek = (db.proyek || db.projects || []).find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
if (!proyek) { console.log('proyek tak ditemukan'); process.exit(1); }
const pola = /salah atau hasilnya kurang tepat|🎉|Saran data \(tidak masuk naskah\)|lebih kuat bila ditambah data|Foto Dokumentasi Lampiran|maks 30 foto per lampiran|boleh pilih beberapa sekaligus|Lab Revisi Skripsi|dokumen otomatis ter-update/;
let dihapus = 0;
const bersihkan = (konten) => {
  const s = String(konten || '');
  return s.replace(/<p\b[^>]*>[\s\S]*?<\/p>/gi, (blok) => {
    const plain = blok.replace(/<[^>]+>/g, '').trim();
    if (pola.test(plain)) { dihapus += 1; return ''; }
    return blok;
  });
};
(proyek.depan?.halaman || []).forEach((h) => { h.konten = bersihkan(h.konten); });
(proyek.bab || []).forEach((b) => (b.sub || []).forEach((s) => { s.konten = bersihkan(s.konten); }));
(proyek.lampiran?.sub || []).forEach((s) => { s.konten = bersihkan(s.konten); });
if (!db.proyek && db.projects) { fs.writeFileSync(berkas, JSON.stringify(db, null, 2)); } else { fs.writeFileSync(berkas, JSON.stringify(db, null, 2)); }
console.log('paragraf dihapus:', dihapus);
