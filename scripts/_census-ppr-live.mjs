import fs from 'fs';
const B = 'docs/live-capture/_dxm/live/word/';
const doc = fs.readFileSync(B + 'document.xml', 'utf8');
const out = [];
const w = (s) => { out.push(s); console.log(s); };

const paras = doc.match(/<w:p>[\s\S]*?<\/w:p>|<w:p\/>/g) || [];
const norm = (s) => s.replace(/\s+/g, ' ').replace(/> </g, '><');
const gaya = {};
for (const p of paras) {
  const st = (p.match(/w:pStyle w:val="([^"]+)"/) || [])[1] || 'Normal';
  const pr = (p.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0];
  let q = norm(pr);
  if (!q) q = '(kosong)';
  gaya[st] = gaya[st] || {};
  gaya[st][q] = (gaya[st][q] || 0) + 1;
}
for (const [st, m] of Object.entries(gaya)) {
  w(`\n===== ${st} (${Object.values(m).reduce((a, b) => a + b, 0)}) =====`);
  Object.entries(m).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => w(`x${v}  ${k}`));
}
w('\npageBreakBefore: ' + (doc.match(/<w:pageBreakBefore\/>/g) || []).length);
w('br type=page: ' + (doc.match(/<w:br w:type="page"\/>/g) || []).length);
fs.writeFileSync('docs/live-capture/_ppr-live-per-gaya.txt', out.join('\n'));
