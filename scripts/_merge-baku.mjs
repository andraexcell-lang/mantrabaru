import fs from 'fs';
import path from 'path';

const dir = 'docs/live-capture/fresh';
const files = fs.readdirSync(dir).filter((f) => f.startsWith('dashboard__member__pedoman-kampus__') && f.endsWith('.html'));

function extractBaku(h) {
  let decoded = '';
  const re = /self\.__next_f\.push\((\[.*?\])\)<\/script>/gs;
  let m;
  while ((m = re.exec(h))) {
    try { const arr = JSON.parse(m[1]); if (typeof arr[1] === 'string') decoded += arr[1]; } catch (e) {}
  }
  const start = decoded.indexOf('"baku":{');
  if (start < 0) return null;
  let i = decoded.indexOf('{', start);
  let depth = 0, end = -1, inStr = false, esc = false;
  for (let p = i; p < decoded.length; p++) {
    const c = decoded[p];
    if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inStr = false; }
    else { if (c === '"') inStr = true; else if (c === '{') depth++; else if (c === '}') { depth--; if (depth === 0) { end = p; break; } } }
  }
  try { return JSON.parse(decoded.slice(i, end + 1)); } catch (e) { return null; }
}

let firstDaftar = null, allSame = true, totalKeys = new Set(), missing = 0;
const perFile = [];
for (const f of files) {
  const h = fs.readFileSync(path.join(dir, f), 'utf8');
  const b = extractBaku(h);
  if (!b) { missing++; console.log('NO BAKU', f); continue; }
  const sig = JSON.stringify(b.daftar);
  if (!firstDaftar) firstDaftar = sig;
  else if (sig !== firstDaftar) { allSame = false; }
  Object.keys(b.peta).forEach((k) => totalKeys.add(k));
  perFile.push([f, b]);
}
console.log('files', files.length, 'missing', missing);
console.log('daftar identical across all:', allSame);
if (firstDaftar) console.log('daftar len', JSON.parse(firstDaftar).length);
console.log('total distinct peta keys:', totalKeys.size);
const ids = new Set([...totalKeys].map((k) => k.split('|')[0]));
console.log('distinct pedomanIds:', ids.size);
// store
fs.writeFileSync('.tmp-live-js/baku-merge.json', JSON.stringify({ daftar: firstDaftar ? JSON.parse(firstDaftar) : null, petaAll: [...totalKeys] }));
