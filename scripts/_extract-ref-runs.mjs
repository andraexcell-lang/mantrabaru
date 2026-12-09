// Ekstrak struktur run (plain/italic/hyperlink) 62 referensi live -> JSON
import fs from 'fs';

const xml = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const rels = fs.readFileSync('docs/live-capture/_dxm/live/word/_rels/document.xml.rels', 'utf8');
const mapRel = {};
for (const m of rels.matchAll(/<Relationship Id="([^"]+)"[^>]*Target="([^"]+)"/g)) mapRel[m[1]] = m[2];

const ps = [...xml.matchAll(/<w:p\b[^>]*>[\s\S]*?<\/w:p>/g)].map((m) => m[0]);

const unesc = (s) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const teksP = (p) => [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('');
const gaya = (p) => (p.match(/<w:pStyle w:val="([^"]+)"/) || [])[1] || '';

let start = -1;
for (let i = 0; i < ps.length; i++) if (/^DAFTAR PUSTAKA$/i.test(teksP(ps[i]).trim())) start = i;

const hasil = [];
for (let i = start + 1; i < ps.length; i++) {
  const st = gaya(ps[i]);
  const t = teksP(ps[i]);
  if (/^LAMPIRAN$/i.test(t.trim()) || st === 'Heading1' || st === 'Heading2') break;
  if (t.trim() === '') continue;

  const runs = [];
  const inner = ps[i];
  // urutan anak: <w:r>...</w:r> atau <w:hyperlink ...>...</w:hyperlink>
  const re = /<w:hyperlink\b[^>]*r:id="([^"]+)"[^>]*>[\s\S]*?<\/w:hyperlink>|<w:r\b[\s\S]*?<\/w:r>/g;
  for (const m of inner.matchAll(re)) {
    const frag = m[0];
    const tt = [...frag.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('');
    if (tt === '' ) { continue; }
    const ital = /<w:i\/>|<w:i\s/.test(frag);
    if (frag.startsWith('<w:hyperlink')) {
      runs.push({ t: unesc(tt), link: mapRel[m[1]] || '' });
    } else {
      runs.push(ital ? { t: unesc(tt), i: true } : { t: unesc(tt) });
    }
  }
  hasil.push({ runs });
}
console.log('jumlah ref:', hasil.length);
fs.writeFileSync('docs/live-capture/_ref-live-runs.json', JSON.stringify(hasil, null, 1), 'utf8');
console.log(JSON.stringify(hasil[0], null, 1));
console.log('---');
console.log(JSON.stringify(hasil[5], null, 1));
console.log('--- books (tanpa doi)? cek 5 terakhir punya link:');
hasil.slice(-5).forEach((h, i) => console.log(hasil.length - 5 + i, 'runs:', h.runs.length, 'link:', h.runs.filter(r => r.link).length));
