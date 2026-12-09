import fs from 'fs';
const s = fs.readFileSync('docs/live-capture/_diff-ppr.txt', 'utf8');
const blok = s.split(/\n(?=x\d)/);
for (const b of blok) {
  const [h, ...rest] = b.split('\n');
  const L = rest.find((x) => x.trim().startsWith('L:'));
  const R = rest.find((x) => x.trim().startsWith('R:'));
  console.log(h.padEnd(8), 'L:', (L || '').trim().replace(/^L:/, ''));
  console.log('        R:', (R || '').trim().replace(/^R:/, ''));
}
