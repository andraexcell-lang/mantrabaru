import fs from 'fs';
const dok = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const paras = [...dok.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((x) => x[0]);
const teks = (p) => [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('|');
paras.forEach((p, i) => {
  if (!/<w:pStyle w:val="Heading1"/.test(p)) return;
  const t = teks(p);
  if (/BAB|DAFTAR|LAMPIRAN|PUSTAKA/.test(t)) console.log(i + ' [' + t + ']\n' + p.slice(0, 1500) + '\n');
});