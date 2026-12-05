import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

function walk(d, out = []) {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const f = join(d, e.name);
    if (e.isDirectory()) walk(f, out);
    else if (/page\.js$/.test(e.name)) out.push(f);
  }
  return out;
}

const files = walk('src/app');
for (const f of files) {
  const s = readFileSync(f, 'utf8');
  const m = s.match(/title:\s*(?:'([^']*)'|"([^"]*)"|\{[\s\S]*?default:\s*'([^']*)')/);
  const route = f.replace(/src[\\/]app/, '').replace(/[\\/]?page\.js$/, '').replace(/\\/g, '/') || '/';
  console.log(String(route).padEnd(46), '=>', (m && (m[1] || m[2] || m[3])) || '(no metadata title)');
}
