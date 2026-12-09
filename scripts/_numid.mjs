import fs from 'fs';
const seq = (f) => {
  const s = fs.readFileSync(f, 'utf8');
  const ps = s.match(/<w:p>[\s\S]*?<\/w:p>|<w:p\/>/g) || [];
  return ps.map((p) => (p.match(/<w:numId w:val="(\d+)"/) || [, ''])[1]);
};
const L = seq('docs/live-capture/_dxm/live/word/document.xml');
const R = seq('docs/live-capture/_dxm/rep/word/document.xml');
console.log('live numId berurutan:', L.filter(Boolean).join(','));
console.log('rep  numId berurutan:', R.filter(Boolean).join(','));
// numbering.xml abstrak
const abs = (f) => {
  const x = fs.readFileSync(f, 'utf8');
  const n = (x.match(/<w:num\b/g) || []).length;
  const a = (x.match(/<w:abstractNum\b/g) || []).length;
  return { num: n, abstractNum: a, panjang: x.length };
};
for (const [t, f] of [['LIVE', 'docs/live-capture/_dxm/live/word/numbering.xml'], ['REP', 'docs/live-capture/_dxm/rep/word/numbering.xml']]) {
  try { console.log(t, JSON.stringify(abs(f))); } catch (e) { console.log(t, 'tidak ada'); }
}
