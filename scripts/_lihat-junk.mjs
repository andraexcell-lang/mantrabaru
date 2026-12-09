import fs from 'fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
const tampil = (nama, html, semua) => {
  const ps = [...String(html || '').matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean);
  console.log('==== ' + nama + ' (' + ps.length + ' p)');
  const pilih = semua ? ps : [...ps.slice(0, 5), '...', ...ps.slice(-8)];
  pilih.forEach((t, i) => console.log('  ' + i + ': ' + t.slice(0, 120)));
};
const b1 = p.bab[0];
tampil('BAB1 1.1', b1.sub[0].konten, false);
tampil('LAMP2', p.lampiran.sub[1].konten, false);
tampil('ABSTRACT', p.depan.halaman[5].konten, true);