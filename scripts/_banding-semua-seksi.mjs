// Ringkas semua beda kata live vs replika untuk SEMUA seksi.
import fs from 'node:fs';
const L = JSON.parse(fs.readFileSync('docs/live-capture/live-naskah-09dbb143-751e-4d62-a514-618c1f349816.json', 'utf8'));
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
const teks = (h) => String(h || '').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

const repBagian = [];
for (const h of p.depan?.halaman || []) repBagian.push({ judul: h.judul, html: h.konten });
for (const b of p.bab || []) { repBagian.push({ judul: b.judul, html: b.ringkas || '' }); for (const s of b.sub || []) repBagian.push({ judul: s.judul, html: s.konten }); }
repBagian.push({ judul: 'DAFTAR PUSTAKA', html: (p.referensi || []).map((r) => `${r.penulis} (${r.tahun}). ${r.judul}. ${r.sumber}`).join(' ') });
repBagian.push({ judul: 'LAMPIRAN', html: (p.lampiran?.sub || []).map((s) => `${s.judul} ${s.konten}`).join(' ') });

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
let totHanyaLive = 0, totHanyaRep = 0;
for (const s of L.seksi) {
  const jl = norm(s.judul);
  const pas = repBagian.find((x) => norm(x.judul) === jl || norm(x.judul).endsWith(jl) || jl.endsWith(norm(x.judul)));
  const a = teks(s.html), b = teks(pas?.html || '');
  const A = a.split(' '), B = b.split(' ');
  let i = 0, j = 0; const hl = [], hr = [];
  while (i < A.length && j < B.length) {
    if (A[i] === B[j]) { i++; j++; continue; }
    let k = 1; while (k < 30 && i + k < A.length && A[i + k] !== B[j]) k++;
    let m = 1; while (m < 30 && j + m < B.length && B[j + m] !== A[i]) m++;
    if (k <= m) { hl.push(A.slice(i, i + k).join(' ')); i += k; } else { hr.push(B.slice(j, j + m).join(' ')); j += m; }
  }
  if (i < A.length) hl.push(A.slice(i).join(' '));
  if (j < B.length) hr.push(B.slice(j).join(' '));
  if (!pas) { console.log(`[TIDAK-ADA-PASANGAN] ${s.judul}`); }
  if (hl.length || hr.length) {
    console.log(`\n### ${s.judul}` + (pas ? '' : ' (tanpa pasangan)'));
    if (hl.length) console.log('  HANYA-LIVE:', JSON.stringify(hl.join(' | ').slice(0, 400)));
    if (hr.length) console.log('  HANYA-REP :', JSON.stringify(hr.join(' | ').slice(0, 400)));
  }
  totHanyaLive += hl.length; totHanyaRep += hr.length;
}
console.log('\nringkas: blok hanya-live', totHanyaLive, '| hanya-rep', totHanyaRep);
