import fs from 'fs';
const x = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const body = x.slice(x.indexOf('<w:body>'), x.indexOf('</w:body>'));
const paras = [];
// pisahkan pada tingkat atas (abaikan w:p di dalam w:tbl / w:txbxContent? sederhana: split <w:p> ... </w:p> non-greedy)
const re = /<w:p\b[^>]*>[\s\S]*?<\/w:p>/g;
let m; let i = 0;
while ((m = re.exec(body))) {
  const p = m[0];
  const gaya = (p.match(/<w:pStyle w:val="([^"]+)"/) || [, ''])[1];
  const bidi = /<w:bidi\b/.test(p) ? 'B' : '-';
  const teks = [...p.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map((z) => z[1]).join('').slice(0, 42);
  paras.push({ i: i++, gaya: gaya || '(Normal)', bidi, teks });
}
console.log('total w:p', paras.length);
const noBidi = paras.filter((p) => p.bidi === '-');
console.log('tanpa bidi', noBidi.length);
// distribusi gaya untuk tanpa bidi
const g = {};
for (const p of noBidi) g[p.gaya] = (g[p.gaya] || 0) + 1;
console.log('gaya tanpa bidi', JSON.stringify(g));
const gb = {};
for (const p of paras) if (p.bidi === 'B') gb[p.gaya] = (gb[p.gaya] || 0) + 1;
console.log('gaya dengan bidi', JSON.stringify(gb));
fs.writeFileSync('docs/live-capture/_bidi-live.txt', paras.map((p) => `${String(p.i).padStart(5)} ${p.bidi} ${p.gaya.padEnd(16)} ${p.teks}`).join('\n'), 'utf8');
console.log('ditulis _bidi-live.txt');
