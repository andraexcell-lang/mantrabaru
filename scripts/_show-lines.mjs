import fs from 'fs';
const [file, a, b] = process.argv.slice(2);
const L = fs.readFileSync(file, 'utf8').split(/\r?\n/);
const s = Math.max(1, +a), e = Math.min(L.length, +b);
for (let i = s; i <= e; i++) console.log(String(i).padStart(5) + ': ' + L[i - 1]);
