import fs from 'node:fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
const semua = [];
for (const b of p.bab || []) for (const s of b.sub || []) semua.push([`BAB ${b.nomor} ${s.judul}`, String(s.konten || '')]);
for (const l of p.lampiran?.sub || []) semua.push([`LAMPIRAN ${l.judul}`, String(l.konten || '')]);
for (const [nama, k] of semua) {
  if (/<img|<figure|<figcaption|<table/i.test(k)) {
    console.log('===', nama);
    for (const m of k.matchAll(/<(figure|figcaption|table|img)[^>]*>/gi)) {
      const tag = m[0].slice(0, 120);
      console.log('   ', tag.replace(/src="data:image[^"]*"/, 'src="data:...TRUNC"'));
    }
    const cap = [...k.matchAll(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/gi)].map((m) => m[1].replace(/<[^>]+>/g, '').trim());
    if (cap.length) console.log('    FIGCAPTION:', cap);
    const tbl = [...k.matchAll(/<p[^>]*>\s*(Tabel\s+[^<]{0,60})/gi)].map((m) => m[1].trim());
    if (tbl.length) console.log('    CAPTION-P:', tbl);
  }
}
