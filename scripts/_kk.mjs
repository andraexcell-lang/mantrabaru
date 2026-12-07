// Dump kelas index (a..b) dari <main> sebuah capture, plus cuplikan teks setelahnya.
import fs from 'node:fs';
const file = process.argv[2];
const a = +(process.argv[3] ?? 0);
const b = +(process.argv[4] ?? 9999);
const h = fs.readFileSync(file, 'utf8').replace(/<script[\s\S]*?<\/script>/gi, '');
const m = h.match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
const main = m ? m[1] : h;
const re = /class="([^"]*)"/g;
let mm, i = 0;
while ((mm = re.exec(main))) {
  if (i >= a && i <= b) {
    const cls = mm[1].trim().replace(/\s+/g, ' ');
    const after = main.slice(mm.index + mm[0].length, mm.index + mm[0].length + 110).replace(/<[^>]+>/g, '|').replace(/\s+/g, ' ').trim();
    console.log(i, JSON.stringify(cls.slice(0, 110)), '>>', JSON.stringify(after));
  }
  i++;
}
console.log('total kelas:', i);
