import fs from 'fs';
const dok = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const paras = [...dok.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((x) => x[0]);
const teks = (p) => [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('').replace(/&amp;/g, '&');
for (const g of ['Heading3', 'Heading4']) {
  console.log('==== ' + g + ' ====');
  paras.forEach((p) => {
    const m = /<w:pStyle w:val="([^"]+)"/.exec(p);
    if (m && m[1] === g) console.log('[' + teks(p) + ']');
  });
}