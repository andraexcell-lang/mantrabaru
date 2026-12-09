import fs from 'node:fs';
const dok = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const paras = [...dok.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((m) => m[0]);
const teks = (p) => (p.match(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join('').replace(/\s+/g, ' ').trim();
const gaya = (p) => { const m = p.match(/w:pStyle w:val="([^"]+)"/); return m ? m[1] : ''; };
let mulai = false, nd = 0;
for (const p of paras) {
  const t = teks(p);
  const g = gaya(p);
  if (g === 'Heading2' && /Populasi/.test(t)) mulai = true;
  if (g === 'Heading2' && /Pembahasan/.test(t)) { console.log(`>>> [akhir bab3] ${t}`); break; }
  if (!mulai) continue;
  if (/<w:drawing>/.test(p)) { nd += 1; console.log(`   [[GAMBAR ${nd}]]`); }
  if (t || g === 'Heading1' || g === 'Heading2') console.log(`${g ? '[' + g + ']' : '   '} ${t.slice(0, 95)}`);
}
console.log('total drawing di bab3:', nd);
