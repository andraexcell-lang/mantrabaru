import fs from 'node:fs';
const h = fs.readFileSync('docs/live-capture/fresh/dashboard__member__studio__09dbb143-751e-4d62-a514-618c1f349816.html', 'utf8');
for (const key of ['--hw-font', '--hw-spasi', 'lg:font-[family-name:', 'lg:leading-[var(']) {
  console.log('\n=====', key, '=====');
  let i = -1, n = 0;
  while ((i = h.indexOf(key, i + 1)) !== -1 && n < 8) {
    n++;
    console.log('...' + h.slice(Math.max(0, i - 120), i + 120).replace(/\n/g, ' ') + '...');
  }
  console.log('total kemunculan:', (h.match(new RegExp(key.replace(/[[\]()]/g, '\\$&'), 'g')) || []).length);
}
