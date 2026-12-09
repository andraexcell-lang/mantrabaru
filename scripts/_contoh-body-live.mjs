import fs from 'fs';
const dok = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const paras = [...dok.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((x) => x[0]);
const teks = (p) => [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('');
const body = paras.filter((p) => !/w:pStyle/.test(p) && teks(p).length > 150);
body.slice(0, 3).forEach((p) => console.log(p.slice(0, 900) + '\n'));
const refs = paras.filter((p) => /w:ind w:left="720"/.test(p));
console.log('PARA ind left=720:', refs.length);
if (refs.length) console.log(refs[0].slice(0, 900));