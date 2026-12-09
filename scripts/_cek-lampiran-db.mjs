import fs from 'fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
console.log('JUDUL LAMPIRAN:', JSON.stringify((p.lampiran?.sub || []).map((s) => s.judul)));
(p.lampiran?.sub || []).forEach((s, i) => {
  const ps = [...String(s.konten || '').matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map((x) => x[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
  console.log('--- lampiran', i + 1, s.judul);
  ps.slice(0, 14).forEach((t) => { if (t) console.log('   [' + t.slice(0, 70) + ']'); });
});