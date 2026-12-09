import fs from 'node:fs';
const d = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const paras = [...d.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((m) => m[0]);
const gaya = (p) => { const m = p.match(/w:pStyle w:val="([^"]+)"/); return m ? m[1] : 'NORMAL'; };
const teks = (p) => (p.match(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join('');
const contoh = {};
for (const p of paras) {
  const g = gaya(p);
  if ((g === 'Heading1' || g === 'Heading2' || g === 'Heading3' || g === 'Heading4' || g === 'NORMAL' || g === 'TOC2' || g === 'ListParagraph') && !contoh[g]) contoh[g] = p;
}
for (const g of Object.keys(contoh)) {
  console.log(`\n========== ${g} ==========`);
  console.log(contoh[g].slice(0, 640));
}
