import fs from 'fs';
const x = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const body = x.slice(x.indexOf('<w:body>'), x.indexOf('</w:body>'));
const paras = body.match(/<w:p\b[^>]*>[\s\S]*?<\/w:p>/g) || [];
const hit = {};
for (const p of paras) {
  const pPr = (p.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0];
  const gaya = (pPr.match(/w:pStyle w:val="([^"]+)"/) || [, 'Normal'])[1];
  const runs = p.match(/<w:r\b[^>]*>[\s\S]*?<\/w:r>/g) || [];
  for (const r of runs) {
    const pr = (r.match(/<w:rPr>[\s\S]*?<\/w:rPr>/) || ['(tanpa rPr)'])[0];
    const k = gaya + ' || ' + pr.replace(/\s+/g, ' ');
    hit[k] = (hit[k] || 0) + 1;
  }
}
Object.entries(hit).sort((a, b) => b[1] - a[1]).slice(0, 40).forEach(([k, n]) => console.log('x' + n + '  ' + k));
console.log('... total pola run:', Object.keys(hit).length);
