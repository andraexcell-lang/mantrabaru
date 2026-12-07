import fs from 'node:fs';
const f = 'src/app/dashboard/member/proyek-baru/page.js';
let s = fs.readFileSync(f, 'utf8');
const reps = [
  ['{"Bab 1"}', 'Bab {1}'],
  ['{"Bab 2"}', 'Bab {2}'],
  ['{"Bab 3"}', 'Bab {3}'],
  ['{"Bab 4"}', 'Bab {4}'],
  ['{"Bab 5"}', 'Bab {5}'],
  ['{"7 sub-bab"}', '{7} sub-bab'],
  ['{"6 sub-bab"}', '{6} sub-bab'],
  ['{"4 sub-bab"}', '{4} sub-bab'],
  ['{"2 sub-bab"}', '{2} sub-bab'],
  ['{"0/20 sumber"}', '{0}/{20} sumber'],
  ['{" \u00b7 sisa 3"}', '{" \u00b7 sisa "}{3}'],
];
for (const [a, b] of reps) {
  const n = s.split(a).length - 1;
  if (n === 0) console.log('TIDAK DITEMUKAN:', a);
  s = s.split(a).join(b);
  console.log(`${a} -> ${b}  (${n}x)`);
}
fs.writeFileSync(f, s);
console.log('selesai, len', s.length);
