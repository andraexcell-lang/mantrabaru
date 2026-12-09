import fs from 'fs';
const dok = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const paras = [...dok.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((x) => x[0]);
const lp = paras.filter((p) => /w:pStyle w:val="ListParagraph"/.test(p));
console.log('ListParagraph:', lp.length);
const bentuk = new Map();
lp.forEach((p) => {
  const k = (p.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0];
  bentuk.set(k, (bentuk.get(k) || 0) + 1);
});
[...bentuk].slice(0, 4).forEach(([k, n]) => console.log(n + 'x ' + k.slice(0, 400)));
const t1 = lp[0] ? [...lp[0].matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('') : '';
console.log('contoh:', t1.slice(0, 90));
console.log(lp[0] ? lp[0].slice(0, 800) : '');