import fs from 'node:fs';
const t = fs.readFileSync('src/components/Ikon.jsx', 'utf8');
const nama = [...t.matchAll(/(?:^|[\s,{])(?:'([a-z0-9-]+)'|([a-z][a-z0-9-]*))\s*:/g)].map((m) => m[1] || m[2]);
console.log([...new Set(nama)].sort().join(' '));