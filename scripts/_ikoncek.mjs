import fs from 'node:fs';
const h = fs.readFileSync('tmp_' + process.argv[2] + '.main.html', 'utf8');
const names = [...new Set([...h.matchAll(/lucide-([a-z0-9-]+)/g)].map((m) => m[1]))];
console.log(names.join(' '));
const ikon = fs.readFileSync('src/components/Ikon.jsx', 'utf8');
const missing = names.filter((n) => !ikon.includes("'" + n + "'") && !ikon.includes('"' + n + '"'));
console.log('MISSING:', missing.join(' ') || '(none)');
