import fs from 'node:fs';
const h = fs.readFileSync('docs/live-capture/_ssr-studio-6f.html', 'utf8');
const pos = h.indexOf('Selamat! Penelitian Anda sudah selesai');
// cari pembuka div banner (mundur ke '<div' terdekat sebelum teks)
const start = h.lastIndexOf('<div', pos);
// ambil 1800 char mulai dari start
console.log('=== BANNER ===');
console.log(h.slice(start, start + 1800));
console.log('\n=== CTA BAB (Datanya salah...) ===');
const p2 = h.indexOf('Datanya salah atau hasilnya kurang tepat');
const s2 = h.lastIndexOf('<div', p2);
console.log(h.slice(s2, s2 + 1400));
console.log('\n=== LAB REVISI ===');
const p3 = h.indexOf('Lab Revisi Skripsi');
const s3 = h.lastIndexOf('<button', p3);
console.log(h.slice(s3, s3 + 900));
