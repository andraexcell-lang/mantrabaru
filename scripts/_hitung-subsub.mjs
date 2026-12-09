import fs from 'node:fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
const semua = [];
for (const b of p.bab || []) for (const s of b.sub || []) semua.push(s.konten || '');
for (const s of p.lampiran?.sub || []) semua.push(s.konten || '');
const polos = (h) => String(h).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
let n2 = 0, n3 = 0, n4 = 0;
const ex2 = [], ex3 = [], ex4 = [];
for (const konten of semua) {
  for (const m of String(konten).matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) {
    const t = polos(m[1]);
    if (/^\d+\.\d+\.\d+\.\d+\s+\S/.test(t)) { n4 += 1; if (ex4.length < 5) ex4.push(t); }
    else if (/^\d+\.\d+\.\d+\s+\S/.test(t)) { n3 += 1; if (ex3.length < 5) ex3.push(t); }
    else if (/^\d+\.\d+\s+\S/.test(t)) { n2 += 1; if (ex2.length < 5) ex2.push(t); }
  }
}
console.log('pola X.Y   :', n2, '| contoh:', ex2.join(' ; '));
console.log('pola X.Y.Z :', n3, '| contoh:', ex3.join(' ; '));
console.log('pola X.Y.Z.W:', n4, '| contoh:', ex4.join(' ; '));
