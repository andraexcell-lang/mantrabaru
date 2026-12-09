import fs from 'node:fs';
const j = JSON.parse(fs.readFileSync('docs/live-capture/live-naskah-09dbb143-751e-4d62-a514-618c1f349816.json', 'utf8'));
let total = 0;
for (const [i, s] of j.seksi.entries()) {
  const k = (String(s.html || '').match(/<svg/gi) || []).length;
  const b = (String(s.html || '').match(/<button/gi) || []).length;
  if (k || b > 5) { console.log(`seksi[${i}] lvl${s.level} "${String(s.judul).slice(0, 40)}": svg=${k} button=${b}`); }
  total += k;
}
console.log('total svg:', total);
// contoh svg pertama
const h = j.seksi.find((s) => /<svg/.test(s.html || '')).html;
const a = h.indexOf('<svg');
console.log('\n=== contoh svg ===');
console.log(h.slice(a, a + 900));
