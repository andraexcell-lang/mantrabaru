import fs from 'node:fs';
import path from 'node:path';

function walk(d) {
  let r = [];
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) r = r.concat(walk(p));
    else r.push(p);
  }
  return r;
}

const want = process.argv.slice(2);
const files = walk('.next/static/chunks/app');
const found = {};
for (const f of files) {
  let s;
  try { s = fs.readFileSync(f, 'utf8'); } catch { continue; }
  for (const name of want) {
    const re = new RegExp('createServerReference\\)\\("([0-9a-f]{20,})"[^)]*"' + name + '"');
    const m = s.match(re);
    if (m) found[name] = m[1];
  }
}
for (const name of want) console.log(name + '=' + (found[name] || '(tidak ditemukan)'));
