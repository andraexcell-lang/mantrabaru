import fs from 'node:fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
const polos = (h) => String(h).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const bagian = [];
for (const b of p.bab || []) for (const s of b.sub || []) bagian.push({ lab: `BAB${b.nomor}`, judul: s.judul, k: s.konten });
for (const s of p.lampiran?.sub || []) bagian.push({ lab: 'LAMP', judul: s.judul, k: s.konten });
console.log('== X.Y.Z ==');
let n = 0;
for (const bg of bagian) for (const m of String(bg.k || '').matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) {
  const t = polos(m[1]);
  if (/^\d+\.\d+\.\d+\s+\S/.test(t)) { n += 1; console.log(`  ${n}. [${bg.lab}/${bg.judul.slice(0, 12)}] ${t.slice(0, 60)}`); }
}
console.log('\n== a. (letter-dot) ==');
let a = 0;
for (const bg of bagian) for (const m of String(bg.k || '').matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) {
  const t = polos(m[1]);
  if (/^[a-z]\.\s+\S/.test(t)) { a += 1; console.log(`  ${a}. [${bg.lab}/${bg.judul.slice(0, 12)}] ${t.slice(0, 60)}`); }
}
console.log('total a.:', a);
