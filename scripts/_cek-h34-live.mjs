import fs from 'node:fs';
const dok = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const paras = [...dok.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((m) => m[0]);
const teks = (p) => (p.match(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join('').replace(/\s+/g, ' ').trim();
const gaya = (p) => { const m = p.match(/w:pStyle w:val="([^"]+)"/); return m ? m[1] : ''; };
const kumpul = (g) => paras.filter((p) => gaya(p) === g).map(teks);
for (const g of ['Heading1', 'Heading2', 'Heading3', 'Heading4']) {
  const a = kumpul(g);
  console.log(`\n=== ${g} (${a.length}) ===`);
  a.slice(0, 32).forEach((t, i) => console.log(`  ${i + 1}. ${t.slice(0, 70)}`));
}
