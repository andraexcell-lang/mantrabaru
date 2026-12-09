// Banding kata demi kata: live vs replika untuk satu seksi.
import fs from 'node:fs';
const L = JSON.parse(fs.readFileSync('docs/live-capture/live-naskah-09dbb143-751e-4d62-a514-618c1f349816.json', 'utf8'));
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');

const teks = (h) => String(h || '').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const cari = process.argv[2] || '1.1';
const sekL = L.seksi.find((s) => (s.judul || '').startsWith(cari));
let htmlR = '';
for (const h of p.depan?.halaman || []) if ((h.judul || '').startsWith(cari)) htmlR = h.konten;
for (const b of p.bab || []) { if ((b.judul || '').startsWith(cari)) htmlR = b.ringkas || ''; for (const s of b.sub || []) if ((s.judul || '').startsWith(cari)) htmlR = s.konten; }
const A = teks(sekL.html).split(' '), B = teks(htmlR).split(' ');
console.log('kata live', A.length, '| kata rep', B.length);
// diff sederhana: cari blok tambahan di A
let i = 0, j = 0, out = 0;
while (i < A.length && j < B.length) {
  if (A[i] === B[j]) { i++; j++; continue; }
  // cari maju di A
  let k = 1; while (k < 40 && i + k < A.length && A[i + k] !== B[j]) k++;
  let m = 1; while (m < 40 && j + m < B.length && B[j + m] !== A[i]) m++;
  if (k <= m) { console.log(`HANYA-LIVE @kata${i}: ${JSON.stringify(A.slice(i, i + k).join(' '))}`); i += k; }
  else { console.log(`HANYA-REP  @kata${j}: ${JSON.stringify(B.slice(j, j + m).join(' '))}`); j += m; }
  if (++out >= 60) { console.log('...'); break; }
}
if (i < A.length) console.log('SISA LIVE:', JSON.stringify(A.slice(i).join(' ').slice(0, 300)));
if (j < B.length) console.log('SISA REP :', JSON.stringify(B.slice(j).join(' ').slice(0, 300)));
