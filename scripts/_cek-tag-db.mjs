import fs from 'node:fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
// hitung tag heading di semua konten
const semua = [];
for (const b of p.bab || []) for (const s of b.sub || []) semua.push(s.konten || '');
for (const s of p.lampiran?.sub || []) semua.push(s.konten || '');
const g = semua.join('\n');
for (const t of ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']) console.log(`<${t}>:`, (g.match(new RegExp(`<${t}[ >]`, 'gi')) || []).length);
console.log('class="font-semibold ...":', (g.match(/class="font-semibold[^"]*"/gi) || []).length);
// contoh sub 3.5 awal
const b3 = p.bab.find((b) => String(b.nomor) === '3');
const s5 = b3.sub[4];
console.log('\n=== awal konten 3.5 ===');
console.log(String(s5.konten).slice(0, 700));
