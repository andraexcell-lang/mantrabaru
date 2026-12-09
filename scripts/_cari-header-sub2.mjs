import fs from 'node:fs';
const h = fs.readFileSync('docs/live-capture/fresh/dashboard__member__studio__09dbb143-751e-4d62-a514-618c1f349816.html', 'utf8');
const i = h.indexOf('lucide-graduation-cap');
console.log(h.slice(i, i + 4200).replace(/></g, '>\n<'));