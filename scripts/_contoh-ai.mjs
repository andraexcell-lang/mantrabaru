// BUKTI: apakah replika punya mesin AI? Tunjukkan cara kerja src/lib/ai.js
// Pakai: node scripts/_contoh-ai.mjs [idProyek]
import fs from 'node:fs';
import { generateSubbab, parafrase, hash } from '../src/lib/ai.js';
import { REFERENSI } from '../src/lib/seed/referensi.js';

const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const id = process.argv[2] || '4551556e';
const p = db.proyek.find((x) => String(x.id).startsWith(id));

console.log('proyek:', p.judul);
console.log('metode:', p.metode, '| kampus:', p.kampus, '| jurusan:', p.jurusan);

const bersih = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const kata = (h) => bersih(h).split(' ').filter(Boolean).length;

// 1) determinisme: dua panggilan identik
const a = generateSubbab({ proyek: p, bab: 1, sub: '1.1 Latar Belakang' });
const b = generateSubbab({ proyek: p, bab: 1, sub: '1.1 Latar Belakang' });
console.log('\n== DETERMINISME ==');
console.log('panggilan 1 == panggilan 2 ?', a === b, '| hash(judul|bab|sub|arahan) =', hash(`${p.judul}-1-1.1 Latar Belakang-`));
console.log('panjang Latar Belakang:', kata(a), 'kata');

console.log('\n== CONTOH KELUARAN (200 kata pertama) ==');
console.log(bersih(a).slice(0, 1200), '...');

console.log('\n== SUB-BAB LAIN: 3.5 Teknik Analisis Data ==');
const c = generateSubbab({ proyek: p, bab: 3, sub: '3.5 Teknik Analisis Data' });
console.log(bersih(c).slice(0, 700), '...');

console.log('\n== PARAFRASE (kamus sinonim) ==');
const t = 'Penelitian ini bertujuan untuk menganalisis pengaruh motivasi kerja terhadap kinerja pegawai.';
for (const tingkat of ['Ringan', 'Sedang', 'Menyeluruh']) console.log('-', tingkat + ':', parafrase(t, 'Akademik formal', tingkat));

console.log('\n== BASIS PENGETAHUAN ==');
console.log('jumlah referensi seed:', REFERENSI.length);
console.log('contoh 3 referensi:', REFERENSI.slice(0, 3).map((r) => `${r.penulis} (${r.tahun}) — ${r.jurnal}`).join(' | '));