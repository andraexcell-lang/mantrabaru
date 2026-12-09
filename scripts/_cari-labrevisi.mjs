import fs from 'node:fs';
const f = 'docs/live-capture/fresh/dashboard__member__studio__09dbb143-751e-4d62-a514-618c1f349816.html';
const h = fs.readFileSync(f, 'utf8');
let i = h.indexOf('Lab Revisi Skripsi');
console.log('idx', i, 'len', h.length);
if (i >= 0) {
  console.log('--- 1200 sebelum ---');
  console.log(h.slice(Math.max(0, i - 1200), i + 1400));
}