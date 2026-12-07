import fs from 'fs';

const f = process.argv[2] || 'docs/live-capture/fresh/dashboard__member__pedoman-kampus__itb.html';
const tag = process.argv[3] || 'itb';
const h = fs.readFileSync(f, 'utf8');

// Extract all self.__next_f.push(<json array>) string contents
let decoded = '';
let re = /self\.__next_f\.push\((\[.*?\])\)<\/script>/gs;
let m;
while ((m = re.exec(h))) {
  try {
    const arr = JSON.parse(m[1]);
    if (typeof arr[1] === 'string') decoded += arr[1];
  } catch (e) {}
}
console.log('decoded payload chars:', decoded.length);

const start = decoded.indexOf('"baku":{');
console.log('baku idx', start);
if (start < 0) {
  fs.writeFileSync('.tmp-live-js/decoded-' + tag + '.txt', decoded);
  console.log('no baku; wrote decoded');
  process.exit(1);
}
let i = decoded.indexOf('{', start);
let depth = 0, end = -1, inStr = false, esc = false;
for (let p = i; p < decoded.length; p++) {
  const c = decoded[p];
  if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inStr = false; }
  else { if (c === '"') inStr = true; else if (c === '{') depth++; else if (c === '}') { depth--; if (depth === 0) { end = p; break; } } }
}
const raw = decoded.slice(i, end + 1);
let obj = null;
try { obj = JSON.parse(raw); } catch (e) { console.log('parse fail', e.message); }
if (!obj) { fs.writeFileSync('.tmp-live-js/baku-raw-' + tag + '.txt', raw); process.exit(1); }
console.log('keys:', Object.keys(obj));
console.log('daftar len:', obj.daftar?.length);
const pk = Object.keys(obj.peta || {});
console.log('peta keys:', pk.length, pk.slice(0, 6).join(' | '));
const ids = new Set(pk.map((k) => k.split('|')[0]));
console.log('distinct pedomanIds in peta:', ids.size);
fs.writeFileSync('.tmp-live-js/baku-' + tag + '.json', JSON.stringify(obj));
console.log('wrote .tmp-live-js/baku-' + tag + '.json');
