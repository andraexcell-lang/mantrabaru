import fs from 'fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const cari = (o) => {
  const k = (o && o.proyek) || (o && o.projects) || [];
  return k.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
};
const p = cari(db);
if (!p) { console.log('proyek tak ditemukan; kunci:', Object.keys(db)); process.exit(0); }
const pola = /salah atau hasilnya kurang tepat|🎉|Saran data \(tidak masuk naskah\)|lebih kuat bila ditambah data|Foto Dokumentasi Lampiran|maks 30 foto per lampiran|boleh pilih beberapa sekaligus|Lab Revisi Skripsi|dokumen otomatis ter-update/;
const telusur = (arr, jalur) => {
  (arr || []).forEach((b, i) => {
    const bagian = [['bab', i, b.sub ? 'sub' : '', b.judul]];
    (b.sub || []).forEach((s, j) => {
      const t = String(s.konten || '');
      for (const m of t.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) {
        const plain = m[1].replace(/<[^>]+>/g, '').trim();
        if (pola.test(plain)) console.log(jalur, `bab[${i}] sub[${j}]`, JSON.stringify(s.judul), '=>', JSON.stringify(plain.slice(0, 90)));
      }
    });
  });
};
console.log('depan halaman:', (p.depan?.halaman || []).length);
(p.depan?.halaman || []).forEach((h, i) => {
  const t = String(h.konten || '');
  for (const m of t.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) {
    const plain = m[1].replace(/<[^>]+>/g, '').trim();
    if (pola.test(plain)) console.log('depan', `hal[${i}]`, JSON.stringify(h.judul), '=>', JSON.stringify(plain.slice(0, 90)));
  }
});
telusur(p.bab, 'bab');
console.log('lampiran sub:', (p.lampiran?.sub || []).length);
(p.lampiran?.sub || []).forEach((s, j) => {
  const t = String(s.konten || '');
  for (const m of t.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) {
    const plain = m[1].replace(/<[^>]+>/g, '').trim();
    if (pola.test(plain)) console.log('lampiran', `sub[${j}]`, JSON.stringify(s.judul), '=>', JSON.stringify(plain.slice(0, 90)));
  }
});
