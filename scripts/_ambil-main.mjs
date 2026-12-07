import fs from 'node:fs';
const name = process.argv[2];
const h = fs.readFileSync('docs/live-capture/fresh/' + name + '.html', 'utf8').replace(/<script[\s\S]*?<\/script>/gi, '');
const m = h.match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
const main = m ? m[1] : h;
fs.writeFileSync('tmp_' + name + '.main.html', main);
console.log('wrote tmp_' + name + '.main.html', main.length, 'bytes');
