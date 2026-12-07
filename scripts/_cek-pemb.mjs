import fs from 'node:fs';
const h = fs.readFileSync('docs/live-capture/fresh/dashboard__member__pembelajaran.html', 'utf8');
for (const k of ['<div hidden', 'hidden id=', 'id="S:', '<template', 'B:0', 'S:0', 'self.__next_f', '</main>']) {
  console.log(k, h.split(k).length - 1);
}
let i = h.indexOf('Pembelajaran · Gratis');
console.log('ctx:', JSON.stringify(h.slice(i - 500, i + 30)));
