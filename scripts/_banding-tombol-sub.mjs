import fs from 'node:fs';
const rep = fs.readFileSync('docs/live-capture/_ssr-studio-6f.html', 'utf8');
const live = fs.readFileSync('docs/live-capture/fresh/dashboard__member__studio__09dbb143-751e-4d62-a514-618c1f349816.html', 'utf8');

// ambil 4 tombol pertama dari live
const i = live.indexOf('title="Perdalam sub-bab ini');
const j = live.indexOf('</button>', live.indexOf('lucide-trash2') );
const blokLive = live.slice(i, live.indexOf('</svg>', live.indexOf('lucide-trash2')) + 6);
const daftar = [
  'title="Perdalam sub-bab ini — gratis sekali per bab, berikutnya 1 kredit. Isi yang sudah ada tidak diubah, hanya ditambah"',
  'title="Ringkas sub-bab ini — gratis sekali per bab, berikutnya 1 kredit. Judul, tabel, dan angka tidak diubah"',
  'title="Penjelasan: bagian-bagian sub-bab ini dan fungsinya, dengan bahasa sederhana — gratis"',
  'aria-label="Hapus sub-bab"',
  'lucide-shrink',
  'lucide-graduation-cap',
  'lucide-trash2',
  'text-emerald-700',
  'dark:text-emerald-400',
  'hover:bg-emerald-600/10',
  'hover:bg-red-50',
  'hover:text-red-600',
  'dark:hover:bg-red-400/10',
  'text-muted transition-opacity',
  '<span class="hidden sm:inline">Penjelasan</span>',
  '<span class="hidden sm:inline">Ringkas</span>',
];
console.log('== penanda live ada di replika? ==');
for (const d of daftar) console.log((rep.includes(d) ? 'ADA    ' : 'TIDAK  ') + d.slice(0, 90));

// bandingkan potongan tombol (buang atribut react)
const rapikan = (s) => s
  .replace(/ aria-hidden="true"/g, '')
  .replace(/ strokeWidth=/g, ' stroke-width=')
  .replace(/ strokeLinecap=/g, ' stroke-linecap=')
  .replace(/ strokeLinejoin=/g, ' stroke-linejoin=')
  .replace(/ class=/g, ' class=')
  .replace(/\s+/g, ' ');
const r = rep.indexOf('title="Perdalam sub-bab ini');
const blokRep = rep.slice(r, rep.indexOf('</svg>', rep.indexOf('lucide-trash2', r)) + 6);
console.log('\npanjang blok live', blokLive.length, '| replika', blokRep.length);
fs.writeFileSync('_tmp-tombol-live.txt', rapikan(blokLive).replace(/></g, '>\n<'));
fs.writeFileSync('_tmp-tombol-rep.txt', rapikan(blokRep).replace(/></g, '>\n<'));