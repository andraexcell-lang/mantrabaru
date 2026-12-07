// Ambil daftar stylesheet internal (/_next/static/css/*.css) dari capture live.
import fs from 'node:fs';
const h = fs.readFileSync(process.argv[2], 'utf8');
const a = [...h.matchAll(/"(\/_next\/static\/css\/[^"]+\.css)"/g)].map((x) => x[1]);
const uniq = [...new Set(a)];
console.log(uniq.length + ' stylesheet:');
for (const u of uniq) console.log('  ' + u);
fs.writeFileSync('scripts/live/_css-urls.txt', uniq.join('\n'));
