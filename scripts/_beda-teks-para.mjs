import fs from 'fs';
const ambil = (f) => {
  const dok = fs.readFileSync(f, 'utf8');
  return [...dok.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((x) => [...x[0].matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((y) => y[1]).join(''));
};
const L = ambil('docs/live-capture/_dxm/live/word/document.xml');
const R = ambil('docs/live-capture/_dxm/rep/word/document.xml');
// cari paragraf pertama yang teksnya mirip tapi beda
const cari = (idxL, idxR) => {
  const a = L[idxL], b = R[idxR];
  console.log('L len=' + a.length + ' R len=' + b.length);
  let i = 0;
  while (i < Math.min(a.length, b.length) && a[i] === b[i]) i++;
  console.log('sama sampai ' + i + ': ...' + JSON.stringify(a.slice(Math.max(0, i - 40), i + 60)));
  console.log('             R: ...' + JSON.stringify(b.slice(Math.max(0, i - 40), i + 60)));
};
cari(146, 144);