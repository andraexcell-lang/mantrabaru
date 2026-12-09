import fs from 'fs';
const dok = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const paras = [...dok.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((x) => x[0]);
paras.forEach((p) => {
  if (!/<w:pStyle w:val="Heading2"/.test(p)) return;
  const t = [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('');
  if (/Lampiran|^[1-5]\.1 /.test(t)) console.log('[' + t + '] ' + (p.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0]);
});