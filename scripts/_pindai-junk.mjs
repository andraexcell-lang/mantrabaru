import fs from 'fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
const kunci = /latar belakangmu|akan lebih kuat|datanya salah|ditulis ulang|foto dokumentasi|lampiran akan|revisi isi tiap|kamu bisa|kamu dapat|berikut adalah|saya akan|apakah kamu|mohon|silakan|pastikan|jangan lupa|catatan:/i;
let total = 0;
const pindai = (nama, html) => {
  [...String(html || '').matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].forEach((m) => {
    const t = m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (t && kunci.test(t)) { console.log(nama + ' :: ' + t.slice(0, 150)); total++; }
  });
};
(p.depan.halaman || []).forEach((h) => pindai('DEPAN:' + h.judul, h.konten));
(p.bab || []).forEach((b) => { pindai('BAB' + b.nomor, b.konten); (b.sub || []).forEach((s) => pindai(b.nomor + '.' + s.judul, s.konten)); });
(p.lampiran?.sub || []).forEach((s) => pindai('LAMP:' + s.judul, s.konten));
console.log('TOTAL curiga:', total);