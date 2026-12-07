import fs from 'node:fs';
const h = fs.readFileSync(process.argv[2], 'utf8');
const m = [...h.matchAll(/class="(rounded-md border p-3[^"]*)"/g)].map((x) => x[1]);
console.log(JSON.stringify(m, null, 1));
