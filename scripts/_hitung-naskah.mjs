import fs from 'node:fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
const bag = [];
for (const h of p.depan?.halaman || []) bag.push(['depan:' + h.kunci, h.konten || '']);
for (const b of p.bab || []) for (const s of b.sub || []) bag.push([`${b.nomor}.${s.judul}`, s.konten || '']);
for (const l of p.lampiran?.sub || []) bag.push(['lamp:' + l.judul, l.konten || '']);
const g = bag.map((x) => x[1]).join('\n');
const c = (re) => (g.match(re) || []).length;
for (const t of ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'img', 'svg', 'table', 'ul', 'ol', 'p>[^<]', 'blockquote']) {
  console.log(t.padEnd(12), c(new RegExp('<' + t, 'gi')));
}
console.log('--- heading per bagian (yang punya <h):');
for (const [nama, konten] of bag) {
  const h = (konten.match(/<h[1-6][\s>]/gi) || []).length;
  if (h) console.log('  ', nama, '=>', h);
}
console.log('bagian:', bag.length);
