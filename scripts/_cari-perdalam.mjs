import fs from 'node:fs';
const h = fs.readFileSync('docs/live-capture/fresh/dashboard__member__studio__09dbb143-751e-4d62-a514-618c1f349816.html', 'utf8');
let i = -1, n = 0;
while ((i = h.indexOf('Perdalam', i + 1)) !== -1 && n < 3) {
  n++;
  const s = h.lastIndexOf('<div', i);
  const e = h.indexOf('</div>', i);
  console.log('--- hit ' + n + ' pos ' + i + ' ---');
  console.log(h.slice(s, e + 6));
  console.log();
}
console.log('total Perdalam:', (h.match(/Perdalam/g) || []).length);