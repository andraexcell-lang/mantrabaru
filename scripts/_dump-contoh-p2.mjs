import fs from 'fs';
const B = 'docs/live-capture/_dxm/live/word/';
const doc = fs.readFileSync(B + 'document.xml', 'utf8');
const paras = doc.match(/<w:p>[\s\S]*?<\/w:p>/g) || [];
const show = (nama, pred, n = 1) => {
  console.log('=== ' + nama + ' ===');
  let c = 0;
  for (const p of paras) {
    if (!pred(p)) continue;
    console.log(p.slice(0, 1400));
    console.log('');
    if (++c >= n) break;
  }
};
// paragraf prosa Normal (ind firstLine 720)
show('PROSA NORMAL', (p) => /<w:ind w:firstLine="720"\/>/.test(p) && /Motivasi/.test(p));
// paragraf prosa dengan italik
show('PROSA ITALIK', (p) => /<w:ind w:firstLine="720"\/>/.test(p) && /<w:i\/>/.test(p));
// spacer after 60 (setelah tabel)
show('SPACER after60', (p) => /<w:pPr><w:spacing w:after="60"\/><\/w:pPr><\/w:p>/.test(p), 2);
// paragraf pemisah dgn spacing before saja
show('SPACER before', (p) => /<w:pPr><w:spacing w:before="[0-9]+"\/><\/w:pPr><\/w:p>/.test(p), 3);
// hyperlink di body
show('HYPERLINK BODY', (p) => /<w:hyperlink /.test(p) && !/hanging="720"/.test(p), 1);
// numId 1 (bullet?) dipakai?
const pakai1 = (doc.match(/<w:numId w:val="1"\/>/g) || []).length;
console.log('=== numId=1 dipakai: ' + pakai1 + 'x ===');
// cari numFmt bullet di document? (tidak ada; cek numbering)
const num = fs.readFileSync(B + 'numbering.xml', 'utf8');
console.log('bullet lvlText di numbering:', (num.match(/numFmt w:val="bullet"/g) || []).length);
// blast: paragraf dg pStyle Heading1 untuk melihat apakah ada run rPr
show('H1 LAIN', (p) => /w:pStyle w:val="Heading1"/.test(p) && /KATA PENGANTAR|ABSTRAK/.test(p), 3);
// paragraf di dalam tabel
const tbl = doc.match(/<w:tbl>[\s\S]*?<\/w:tbl>/g) || [];
console.log('=== SEL CONTOH ===');
const sel = (tbl[0] || '').match(/<w:tc>[\s\S]*?<\/w:tc>/g) || [];
console.log(sel.slice(0, 2).join('\n'));
console.log('--- baris data pertama tbl1 ---');
const trs = (tbl[0] || '').match(/<w:tr>[\s\S]*?<\/w:tr>/g) || [];
console.log((trs[1] || '').slice(0, 900));
console.log('=== tblPr/grid tbl1 ===');
const t1 = tbl[0] || '';
console.log((t1.match(/<w:tblPr>[\s\S]*?<\/w:tblPr>/) || [])[0]);
console.log((t1.match(/<w:tblGrid>[\s\S]*?<\/w:tblGrid>/) || [])[0]);
