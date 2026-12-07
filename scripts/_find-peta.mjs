import fs from 'fs';
const f = 'docs/live-capture/fresh/dashboard__member__pedoman-kampus__itb.html';
const h = fs.readFileSync(f, 'utf8');
for (const needle of ['"peta"', 'peta', 'baku', 'a7b718bc6e14']) {
  let idx = h.indexOf(needle);
  console.log('---', needle, 'first@', idx, 'count', h.split(needle).length - 1);
}
const i = h.indexOf('"peta"');
if (i >= 0) console.log(h.slice(i - 200, i + 1200));
