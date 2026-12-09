import fs from 'fs';
const baca = (f) => {
  const xml = fs.readFileSync(f, 'utf8');
  const ps = [...xml.matchAll(/<w:p\b[^>]*>[\s\S]*?<\/w:p>/g)].map((m) => m[0]);
  return ps.map((p) => {
    const runs = [...p.matchAll(/<w:r\b[\s\S]*?<\/w:r>|<w:hyperlink\b[\s\S]*?<\/w:hyperlink>/g)].map((m) => m[0]);
    return runs.filter((r) => /<w:i\/>/.test(r)).map((r) => [...r.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('')).filter((t) => t !== '');
  });
};
const L = baca('docs/live-capture/_dxm/live/word/document.xml');
const R = baca('docs/live-capture/_dxm/rep/word/document.xml');
const datar = (arr) => arr.flatMap((r, i) => r.map((t) => i + ': ' + t.slice(0, 80)));
const a = datar(L), b = datar(R);
console.log('live italic-run:', a.length, ' rep:', b.length);
// tampilkan perbedaan dengan penyelarasan sederhana
const setB = new Set(b);
for (const x of a) if (!setB.has(x)) console.log('HANYA LIVE:', x);
const setA = new Set(a);
for (const x of b) if (!setA.has(x)) console.log('HANYA REP :', x);
