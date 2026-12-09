import fs from 'fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
const h = p.depan.halaman[5];
[...String(h.konten).matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].forEach((m, i) => {
  console.log('[' + i + '] ' + m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 400));
});