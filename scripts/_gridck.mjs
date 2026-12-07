import fs from 'node:fs';
const k = process.argv[2];
const h = fs.readFileSync('docs/live-capture/fresh/dashboard__member__pedoman-kampus__' + k + '.html', 'utf8');
const g = [...h.matchAll(/class="([^"]*)"/g)].map((x) => x[1]).filter((c) => /items-stretch|xl:grid-cols-5|lg:grid-cols-4/.test(c));
console.log('GRIDS:', JSON.stringify([...new Set(g)]));
const sp = [...h.matchAll(/grid gap-3 rounded-xl p-3 sm:grid-cols-[^"]*/g)].map((x) => x[0]);
console.log('SELECTROW:', JSON.stringify([...new Set(sp)]));
