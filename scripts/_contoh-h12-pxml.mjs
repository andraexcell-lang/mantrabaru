import fs from 'fs';
const dok = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const paras = [...dok.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((x) => x[0]);
const teks = (p) => [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('');
for (const g of ['Heading1', 'Heading2']) {
  const list = paras.filter((p) => new RegExp('<w:pStyle w:val="' + g + '"').test(p));
  console.log('==== ' + g + ' (' + list.length + ') ====');
  list.slice(0, 3).forEach((p) => console.log(p.slice(0, 1400) + '\n'));
}