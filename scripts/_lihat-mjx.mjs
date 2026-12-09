import fs from 'node:fs';
const j = JSON.parse(fs.readFileSync('docs/live-capture/live-naskah-09dbb143-751e-4d62-a514-618c1f349816.json', 'utf8'));
const s = JSON.stringify(j);
let idx = -1, n = 0;
while ((idx = s.toLowerCase().indexOf('mjx', idx + 1)) !== -1 && n < 8) {
  n += 1;
  console.log(`--- mjx @${idx} ---`);
  console.log(s.slice(Math.max(0, idx - 160), idx + 200).replace(/\\n/g, ' '));
}
console.log('\n== cari rumus/LaTeX marker ==');
for (const m of ['\\(', '\\frac', 'math', 'MathJax', 'aria-label', '<svg']) {
  console.log(m, ':', (s.split(m).length - 1));
}
// lihat seksi 27 dengan tag span & button
const h = j.seksi[27].html;
const spans = h.match(/<span[^>]*>/g) || [];
console.log('\ncontoh span:', spans.slice(0, 6).join(' | '));
const btns = h.match(/<button[^>]*>[\s\S]*?<\/button>/g) || [];
console.log('contoh button:', btns.slice(0, 4).join(' | ').slice(0, 400));
