import fs from 'node:fs';
const h = fs.readFileSync('docs/live-capture/fresh/dashboard__member__studio__09dbb143-751e-4d62-a514-618c1f349816.html', 'utf8');
const i = h.indexOf('1.1 Latar Belakang');
console.log(h.slice(i - 2600, i + 2600).replace(/></g, '>\n<'));