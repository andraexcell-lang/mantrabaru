import fs from 'fs';
const n = fs.readFileSync('docs/live-capture/_dxm/live/word/numbering.xml', 'utf8');
const abs = [...n.matchAll(/<w:abstractNum w:abstractNumId="(\d+)"[\s\S]*?<\/w:abstractNum>/g)].map((m) => m[0]);
abs.forEach((a) => {
  const id = (/w:abstractNumId="(\d+)"/.exec(a) || [])[1];
  const fmt = (/<w:numFmt w:val="([^"]+)"/.exec(a) || [])[1];
  const teks = (/<w:lvlText w:val="([^"]*)"/.exec(a) || [])[1];
  const ind = (/<w:ind [^>]*\/>/.exec(a) || [])[0];
  const rpr = (/<w:rPr>[\s\S]*?<\/w:rPr>/.exec(a) || [])[0];
  console.log(id + ' ' + fmt + ' text=' + JSON.stringify(teks) + ' ' + ind + ' ' + (rpr || ''));
});