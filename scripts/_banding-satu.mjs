// Banding teks satu seksi live vs replika, tampilkan potongan yang beda.
import fs from 'node:fs';
const L = JSON.parse(fs.readFileSync('docs/live-capture/live-naskah-09dbb143-751e-4d62-a514-618c1f349816.json', 'utf8'));
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');

const teks = (h) => String(h || '').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/[ \t]+/g, ' ').replace(/\s+/g, ' ').trim();

const cari = process.argv[2] || '1.1';
const sekL = L.seksi.find((s) => (s.judul || '').startsWith(cari));
let htmlR = '';
for (const h of p.depan?.halaman || []) if ((h.judul || '').startsWith(cari)) htmlR = h.konten;
for (const b of p.bab || []) {
  if ((b.judul || '').startsWith(cari)) htmlR = b.ringkas || '';
  for (const s of b.sub || []) if ((s.judul || '').startsWith(cari)) htmlR = s.konten;
}
const a = teks(sekL.html), b = teks(htmlR);
console.log('LIVE  len', a.length);
console.log('REP   len', b.length);
// cari segmen 40 char di live yang tidak ada di rep
const N = 40;
const setRep = new Set();
for (let i = 0; i + N <= b.length; i += 20) setRep.add(b.slice(i, i + N));
console.log('\n-- potongan LIVE tidak ada di REPLIKA --');
let n = 0;
for (let i = 0; i + N <= a.length; i += 20) {
  if (!setRep.has(a.slice(i, i + N))) { console.log(`@${i} ${JSON.stringify(a.slice(i, i + N + 30))}`); if (++n >= 25) break; }
}
console.log('total potongan unik dicetak:', n);
