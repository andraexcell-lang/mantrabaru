// Ekstrak konten halaman Legal live (privasi/refund/syarat) dari docs/live-capture/*.html
// menjadi src/lib/seed/legal.js (judul seksi + paragraf, urut & teks persis live).
// Pemakaian: node scripts/live/ekstrak-legal.mjs
import fs from 'node:fs';

const DIR = 'docs/live-capture';
const HALAMAN = [
  ['privasi', 'privasi'],
  ['refund', 'refund'],
  ['syarat', 'syarat'],
];

const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const bersih = (t) => dec(t.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());

const out = {};
for (const [nama, kunci] of HALAMAN) {
  const html = fs.readFileSync(`${DIR}/${nama}.html`, 'utf8').replace(/<script[\s\S]*?<\/script>/gi, '');
  const main = (html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/) || [])[1] || '';
  const diperbarui = bersih(((main.match(/Terakhir diperbarui:[\s\S]*?<\/p>/) || [])[0] || '').replace('Terakhir diperbarui:', ''));
  const seksi = [];
  const re = /<div><h2 class="text-lg font-heading text-brand-dark">([\s\S]*?)<\/h2><div class="mt-2 space-y-3 leading-relaxed text-muted-fg">([\s\S]*?)<\/div><\/div>/g;
  let m;
  while ((m = re.exec(main))) {
    const paragraf = [...m[2].matchAll(/<p>([\s\S]*?)<\/p>/g)].map((x) => bersih(x[1]));
    seksi.push({ judul: bersih(m[1]), paragraf });
  }
  out[kunci] = { diperbarui, seksi };
  console.log(`${nama}: ${seksi.length} seksi, diperbarui "${diperbarui}", ${seksi.reduce((n, s) => n + s.paragraf.length, 0)} paragraf`);
}

const js = `// Dibuat oleh scripts/live/ekstrak-legal.mjs dari capture live (docs/live-capture).
// Teks & urutan seksi persis halaman live; jangan diubah tanpa mengekstrak ulang.
export const LEGAL_LIVE = ${JSON.stringify(out, null, 2)};
`;
fs.writeFileSync('src/lib/seed/legal.js', js);
console.log('ditulis: src/lib/seed/legal.js', js.length, 'char');
