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

const sigToGlobal = new Map();
const daftar = [];
const jelasOut = [];
const peta = {};
const suffixes = new Set();
let conflicts = 0;

for (const f of files) {
  const h = fs.readFileSync(path.join(dir, f), 'utf8');
  const b = extractBaku(h);
  if (!b) continue;
  const localMap = b.daftar.map((list, i) => {
    const sig = JSON.stringify([list, b.jelas?.[i] ?? null]);
    if (!sigToGlobal.has(sig)) {
      sigToGlobal.set(sig, daftar.length);
      daftar.push(list);
      jelasOut.push(b.jelas?.[i] ?? null);
    }
    return sigToGlobal.get(sig);
  });
  for (const [k, arr] of Object.entries(b.peta)) {
    const g = arr.map((x) => (x == null ? null : localMap[x]));
    const prev = peta[k];
    if (prev) {
      if (JSON.stringify(prev) !== JSON.stringify(g)) { conflicts++; }
    } else {
      peta[k] = g;
    }
    suffixes.add(k.split('|')[2]);
  }
}
console.log('global daftar len:', daftar.length);
console.log('global peta keys:', Object.keys(peta).length, 'conflicts:', conflicts);
console.log('distinct jenis suffixes:', [...suffixes].sort().join('\n'));
fs.writeFileSync('src/data/pedoman-baku.json', JSON.stringify({ daftar, jelas: jelasOut, peta }));
console.log('wrote src/data/pedoman-baku.json');
