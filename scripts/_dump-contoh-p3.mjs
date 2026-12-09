import fs from 'fs';
const B = 'docs/live-capture/_dxm/live/word/';
const doc = fs.readFileSync(B + 'document.xml', 'utf8');
console.log('=== ROOT HEAD ===');
console.log(doc.slice(0, 700));
console.log('');
const paras = doc.match(/<w:p>[\s\S]*?<\/w:p>/g) || [];
const show = (nama, pred, n = 1, len = 1500) => {
  console.log('=== ' + nama + ' ===');
  let c = 0;
  for (const p of paras) {
    if (!pred(p)) continue;
    console.log(p.slice(0, len));
    console.log('');
    if (++c >= n) break;
  }
};
show('REF + HYPERLINK', (p) => /w:hanging="720"/.test(p) && /w:hyperlink/.test(p), 1, 2000);
show('REF ITALIK', (p) => /w:hanging="720"/.test(p) && /<w:i\/>/.test(p), 1, 1200);
console.log('=== JUMLAH paragraf dgn w:br ===');
console.log(paras.filter((p) => /<w:br\/>/.test(p)).length);
const withBr = paras.filter((p) => /<w:br\/>/.test(p));
console.log(withBr.slice(0, 3).map((p) => p.slice(0, 400)).join('\n---\n'));
console.log('=== INDUK ind left selain hanging/720 ===');
const set = new Set();
for (const p of paras) {
  const m = p.match(/<w:ind ([^/]*)\/>/);
  if (m) set.add(m[1]);
}
console.log([...set].join('\n'));
