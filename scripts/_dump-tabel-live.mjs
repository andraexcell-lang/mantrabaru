import fs from 'fs';
const B = 'docs/live-capture/_dxm/live/word/';
const doc = fs.readFileSync(B + 'document.xml', 'utf8');
const out = [];
const w = (s) => { out.push(s); console.log(s); };

const tbls = doc.match(/<w:tbl>[\s\S]*?<\/w:tbl>/g) || [];
w('==== TBLW ====');
tbls.forEach((t, i) => {
  const m = t.match(/<w:tblW[^>]*>/);
  const cols = (t.match(/<w:gridCol w:w="(\d+)"/g) || []).map((x) => x.match(/\d+/)[0]).map(Number);
  const sum = cols.reduce((a, b) => a + b, 0);
  w(`tbl${i + 1}: tblW=${m ? m[0] : '-'} cols=${cols.length} sum=${sum}`);
});

w('\n==== JUMLAH trPr tblHeader ====');
w('tblHeader: ' + (doc.match(/<w:tblHeader\/>/g) || []).length);
w('tr total: ' + (doc.match(/<w:tr>/g) || []).length);
w('gridSpan: ' + (doc.match(/<w:gridSpan/g) || []).length);
w('vAlign: ' + (doc.match(/<w:vAlign/g) || []).length);

w('\n==== BARIS DATA tabel 1 (tr ke-2) ====');
const trs = tbls[0].match(/<w:tr>[\s\S]*?<\/w:tr>/g) || [];
w(trs[1] ? trs[1].slice(0, 2200) : '(tak ada)');

w('\n==== tcPr unik (semua tc) ====');
const tcs = doc.match(/<w:tcPr>[\s\S]*?<\/w:tcPr>/g) || [];
const uniq = {};
tcs.forEach((t) => { const k = t.replace(/\d+/g, 'N'); uniq[k] = (uniq[k] || 0) + 1; });
Object.entries(uniq).sort((a, b) => b[1] - a[1]).slice(0, 8).forEach(([k, v]) => w(`x${v} ${k}`));

fs.writeFileSync('docs/live-capture/_dump-tabel.txt', out.join('\n'));
