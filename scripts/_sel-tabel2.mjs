import fs from 'fs';
const x = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const body = x.slice(x.indexOf('<w:body>'), x.indexOf('</w:body>'));
const tok = /<w:tbl>|<\/w:tbl>|<w:p\b[^>]*>[\s\S]*?<\/w:p>|<w:p\/>/g;
let m; let d = 0; let noTbl = -1;
const per = [];
while ((m = tok.exec(body))) {
  const s = m[0];
  if (s === '<w:tbl>') { d++; noTbl++; per[noTbl] = { p240: 0, p360: 0, teks: [] }; continue; }
  if (s === '</w:tbl>') { d--; continue; }
  if (d > 0) {
    const pPr = (s.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0];
    const line = (pPr.match(/w:line="(\d+)"/) || [, ''])[1];
    if (line === '360') { per[noTbl].p360++; per[noTbl].teks.push([...s.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map((z) => z[1]).join('').slice(0, 30)); }
    else per[noTbl].p240++;
  }
}
per.forEach((p, i) => console.log('tabel#' + i, 'line240=' + p.p240, 'line360=' + p.p360, p.p360 ? JSON.stringify(p.teks.slice(0, 4)) : ''));
