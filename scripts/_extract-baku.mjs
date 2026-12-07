import fs from 'fs';

const f = process.argv[2] || 'docs/live-capture/fresh/dashboard__member__pedoman-kampus__itb.html';
const h = fs.readFileSync(f, 'utf8');

// find the baku JSON object: "baku":{...}  -> brace match
const start = h.indexOf('"baku":{');
if (start < 0) { console.log('no baku'); process.exit(1); }
let i = h.indexOf('{', start);
let depth = 0, end = -1, inStr = false, esc = false;
for (let p = i; p < h.length; p++) {
  const c = h[p];
  if (inStr) {
    if (esc) esc = false;
    else if (c === '\\') esc = true;
    else if (c === '"') inStr = false;
  } else {
    if (c === '"') inStr = true;
    else if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) { end = p; break; } }
  }
}
const raw = h.slice(i, end + 1);
// unescape JSON-encoded string: it may be escaped since it's inside a JS string
function unesc(s) {
  // The payload is inside a JS string literal; try JSON.parse on wrapped quotes
  try { return JSON.parse('"' + s.replace(/"/g, '\\"').replace(/\\\\/g, '\\') + '"'); } catch (e) { return s; }
}
// Instead: the raw slice may already be valid JSON (if not escaped). Try direct parse.
let obj = null;
try { obj = JSON.parse(raw); } catch (e) {}
if (!obj) {
  // try replacing \" with "
  const fixed = raw.replace(/\\"/g, '"').replace(/\\\\/g, '\\');
  try { obj = JSON.parse(fixed); } catch (e) { console.log('parse fail', e.message); }
}
if (!obj) { console.log('could not parse baku'); fs.writeFileSync('.tmp-live-js/baku-raw.txt', raw); process.exit(1); }
console.log('keys:', Object.keys(obj));
console.log('daftar len:', obj.daftar?.length);
const pk = Object.keys(obj.peta || {});
console.log('peta keys:', pk.length);
console.log('sample peta keys:', pk.slice(0, 8).join(' | '));
const ids = new Set(pk.map((k) => k.split('|')[0]));
console.log('distinct pedomanIds in peta:', ids.size);
console.log('distinct campuses(size):', JSON.stringify([...ids].slice(0, 5)));
console.log('first daftar:', JSON.stringify(obj.daftar?.[0]));
fs.writeFileSync('.tmp-live-js/baku-' + (process.argv[3] || 'itb') + '.json', JSON.stringify(obj));
