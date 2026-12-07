import fs from 'node:fs';
import path from 'node:path';

const dir = '.next/static/css';
let total = '';
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.css'))) {
  total += fs.readFileSync(path.join(dir, f), 'utf8');
}
const cari = [
  '.lg\\:h-dvh',
  '.lg\\:sticky',
  '.lg\\:self-start',
  '.h-dvh',
  '.lg\\:max-w-\\[21cm\\]',
  '.lg\\:w-\\[72px\\]',
  '.lg\\:w-\\[260px\\]',
  '.min-w-\\[230px\\]',
  '.w-\\[230px\\]',
];
for (const c of cari) {
  console.log(total.includes(c) ? 'ADA  ' : 'TIDAK', c);
}
