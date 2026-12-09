import fs from 'fs';
const x = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const body = x.slice(x.indexOf('<w:body>'), x.indexOf('</w:body>'));
const re = /<w:p\b[^>]*>[\s\S]*?<\/w:p>/g;
let m; const P = [];
while ((m = re.exec(body))) P.push(m[0]);
function feats(p) {
  const pPr = (p.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0];
  return {
    bidi: /<w:bidi\b/.test(pPr),
    gaya: (pPr.match(/<w:pStyle w:val="([^"]+)"/) || [, ''])[1] || '(Normal)',
    pPrRpr: /<w:pPr>[\s\S]*<w:rPr>/.test(pPr),
    ind: /<w:ind\b/.test(pPr),
    jc: (pPr.match(/<w:jc w:val="([^"]+)"/) || [, ''])[1],
    numPr: /<w:numPr\b/.test(pPr),
    line360: /w:line="360"/.test(pPr),
    frame: /<w:framePr\b/.test(pPr),
    pageBreak: /<w:pageBreakBefore\b/.test(pPr),
    tab: /<w:tabs\b/.test(pPr),
    ppr: pPr,
  };
}
const F = P.map(feats);
// cari perbedaan fitur yang memisahkan bidi vs tidak, per gaya
const gayaSet = [...new Set(F.map((f) => f.gaya))];
for (const g of gayaSet) {
  const arr = F.filter((f) => f.gaya === g);
  const ya = arr.filter((f) => f.bidi); const ti = arr.filter((f) => !f.bidi);
  console.log('=== ' + g + '  bidi=' + ya.length + ' non=' + ti.length);
  if (ti.length) {
    const contoh = ti[0];
    console.log('   non-bidi contoh pPr:', contoh.ppr.slice(0, 260));
  }
  if (ya.length) {
    const contoh = ya[0];
    console.log('   bidi     contoh pPr:', contoh.ppr.slice(0, 260));
  }
}
