// Banding naskah LIVE (JSON hasil ekstraksi) vs naskah REPLIKA (proyek db.json)
import fs from 'node:fs';
const LIVE = JSON.parse(fs.readFileSync('docs/live-capture/live-naskah-09dbb143-751e-4d62-a514-618c1f349816.json', 'utf8'));
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');

const teks = (h) => String(h || '').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/[ \t]+/g, ' ').replace(/\s+/g, ' ').trim();

// daftar bagian replika berurutan
const rep = [];
(rep.push(['SAMPUL', p.depan?.judulHalaman ? 'SKRIPSI' : '']), null);
const bagianRep = [];
for (const h of p.depan?.halaman || []) bagianRep.push({ judul: h.judul, html: h.konten });
for (const b of p.bab || []) {
  bagianRep.push({ judul: b.judul, html: b.ringkas || '' });
  for (const s of b.sub || []) bagianRep.push({ judul: s.judul, html: s.konten });
}
bagianRep.push({ judul: 'DAFTAR PUSTAKA', html: (p.referensi || []).map((r) => `${r.penulis} (${r.tahun}). ${r.judul}. ${r.sumber}`).join(' ') });
bagianRep.push({ judul: 'LAMPIRAN', html: (p.lampiran?.sub || []).map((s) => `${s.judul} ${s.konten}`).join(' ') });

console.log('Live seksi:', LIVE.seksi.length, '| Replika bagian:', bagianRep.length);
console.log('\n== Daftar bagian REPLIKA ==');
bagianRep.forEach((x, i) => console.log(String(i).padStart(3), (x.judul || '').slice(0, 70)));

// banding panjang teks per judul yang sama
console.log('\n== Banding panjang teks (live vs replika) per judul ==');
for (const s of LIVE.seksi) {
  const jl = (s.judul || '').toLowerCase().replace(/\s+/g, ' ').trim();
  const pas = bagianRep.find((x) => (x.judul || '').toLowerCase().replace(/\s+/g, ' ').trim() === jl);
  if (!pas) { console.log('HANYA LIVE :', s.judul); continue; }
  const tl = teks(s.html).length, tr = teks(pas.html).length;
  const tanda = Math.abs(tl - tr) < 5 ? 'OK' : (tl > tr ? 'REP-KURANG' : 'REP-LEBIH');
  console.log(`${tanda.padEnd(11)} L${String(tl).padStart(6)} R${String(tr).padStart(6)}  ${s.judul}`);
}
