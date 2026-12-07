import fs from 'node:fs';
const h = fs.readFileSync(process.argv[2], 'utf8');
const re = /rounded-full px-2\.5 py-0\.5 text-xs font-medium (bg-[a-z]+\/10 text-[a-z]+)">([a-zA-Z]+)</g;
const c = {};
let m;
while ((m = re.exec(h))) { const k = m[1] + ' => ' + m[2]; c[k] = (c[k] || 0) + 1; }
console.log(c);
