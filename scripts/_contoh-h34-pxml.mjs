import fs from 'fs';
const dok = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const paras = [...dok.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((x) => x[0]);
const teks = (p) => [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('');
let n = 0;
for (const p of paras) {
  const m = /<w:pStyle w:val="(Heading3|Heading4)"/.exec(p);
  if (m && n < 4) { n++; console.log('==== ' + m[1] + ' ===='); console.log(p.slice(0, 1200)); }
}