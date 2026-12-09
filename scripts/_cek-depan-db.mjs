import fs from 'fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
(p.depan.halaman || []).forEach((h, i) => {
  console.log('=== ' + i + ' ' + JSON.stringify(h.judul) + ' len=' + String(h.konten || '').length);
  const tag = [...String(h.konten || '').matchAll(/<(\w+)[ >]/g)].map((m) => m[1].toLowerCase());
  const hitung = {};
  tag.forEach((t) => (hitung[t] = (hitung[t] || 0) + 1));
  console.log('   tag:', JSON.stringify(hitung));
  const teks = String(h.konten || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  console.log('   teks:', teks.slice(0, 300));
});