import fs from 'fs';
const xml = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const ps = [...xml.matchAll(/<w:p\b[^>]*>[\s\S]*?<\/w:p>/g)].map((m) => m[0]);
const idx = Number(process.argv[2] || 1106);
console.log('RAW live p' + idx + ':');
console.log(ps[idx]);
