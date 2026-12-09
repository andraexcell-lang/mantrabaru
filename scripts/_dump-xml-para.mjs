import fs from 'fs';
const dok = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const paras = [...dok.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((x) => x[0]);
const mulai = Number(process.argv[2] || 0);
const akhir = Number(process.argv[3] || 20);
paras.slice(mulai, akhir).forEach((p, i) => console.log((mulai + i) + ' :: ' + p + '\n'));