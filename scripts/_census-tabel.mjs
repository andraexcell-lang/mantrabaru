import fs from 'fs';
const B = 'docs/live-capture/_dxm/live/word/';
const doc = fs.readFileSync(B + 'document.xml', 'utf8');
const tbls = doc.match(/<w:tbl>[\s\S]*?<\/w:tbl>/g) || [];
tbls.forEach((t, i) => {
  const ps = t.match(/<w:p>[\s\S]*?<\/w:p>/g) || [];
  const lines = {};
  ps.forEach((p) => {
    const pr = (p.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0];
    const l = (pr.match(/w:line="(\d+)"/) || [])[1] || '-';
    const bidi = /w:bidi/.test(pr) ? 'B' : '-';
    lines[`L${l}${bidi}`] = (lines[`L${l}${bidi}`] || 0) + 1;
  });
  const rows = (t.match(/<w:tr>/g) || []).length;
  const trh = (t.match(/<w:tblHeader\/>/g) || []).length;
  const vw = (t.match(/<w:vAlign/g) || []).length;
  console.log(`tbl${i + 1}: rows=${rows} header=${trh} vAlign=${vw} cells=${ps.length} ${JSON.stringify(lines)}`);
});
// cek bold di luar header
const tbl1 = tbls[0];
const trs = tbl1.match(/<w:tr>[\s\S]*?<\/w:tr>/g) || [];
console.log('\nbold runs per row tbl1:', trs.map((tr, i) => i + ':' + ((tr.match(/<w:b\/>/g) || []).length)).join(' '));
