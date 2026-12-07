import fs from 'node:fs';
const s = fs.readFileSync('src/components/Ikon.jsx', 'utf8');
for (const k of ['copy', 'share-2', 'share', 'banknote', 'wallet', 'gift', 'download', 'zap', 'link', 'check', 'users-round', 'hand-coins', 'share2', 'clipboard']) {
  console.log(s.includes("'" + k + "'") || s.includes('"' + k + '"') || s.includes(k + ':') ? 'ADA ' : '-   ', k);
}
// print the keys object region
const i = s.indexOf('export');
console.log('--- head keys ---');
console.log(s.slice(0, 60));
let names = [...s.matchAll(/(?:^|\s)([a-z0-9-]+)\s*:\s*\(/g)].map((m) => m[1]);
console.log('ikon terdaftar:', names.join(', '));
