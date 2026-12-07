import fs from 'fs';
import path from 'path';

const dir = 'docs/live-capture/fresh';
const files = fs.readdirSync(dir).filter((f) => f.startsWith('dashboard__member__pedoman-kampus__') && f.endsWith('.html'));

function decodedOf(h) {
  let decoded = '';
  const re = /self\.__next_f\.push\((\[.*?\])\)<\/script>/gs;
  let m;
  while ((m = re.exec(h))) { try { const arr = JSON.parse(m[1]); if (typeof arr[1] === 'string') decoded += arr[1]; } catch (e) {} }
  return decoded;
}
function brace(dec, start) {
  let i = dec.indexOf('{', start);
  let depth = 0, inStr = false, esc = false;
  for (let p = i; p < dec.length; p++) {
    const c = dec[p];
    if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inStr = false; }
    else { if (c === '"') inStr = true; else if (c === '{') depth++; else if (c === '}') { depth--; if (depth === 0) return dec.slice(i, p + 1); } }
  }
  return null;
}

const out = {};
let ok = 0, fail = 0;
for (const f of files) {
  const dec = decodedOf(fs.readFileSync(path.join(dir, f), 'utf8'));
  const i = dec.indexOf('"kampus":');
  if (i < 0) { fail++; console.log('no kampus', f); continue; }
  const raw = brace(dec, i);
  let obj = null;
  try { obj = JSON.parse(raw); } catch (e) { }
  if (!obj || !obj.slug) { fail++; console.log('bad', f); continue; }
  out[obj.slug] = obj;
  ok++;
}
console.log('ok', ok, 'fail', fail, 'slugs', Object.keys(out).length);
fs.writeFileSync('.tmp-live-js/kampus-full.json', JSON.stringify(out));
// sanity: compare counts
let tata = 0, pel = 0, lp = 0, bakuB = 0, subPen = 0;
for (const k of Object.values(out)) for (const p of k.pedoman || []) for (const v of p.varian || []) {
  if (v.tata) tata++;
  if (v.pelengkap) pel++;
  for (const b of v.bab || []) { if (b.baku) bakuB++; if (b.labelPenjelasan) lp++; if (b.penjelasan) subPen++; for (const s of b.sub || []) { if (s.labelPenjelasan) lp++; } }
}
console.log({ tata, pel, lp, bakuB, subPen });
const noPed = Object.values(out).filter((k) => !(k.pedoman || []).length).map((k) => k.slug);
console.log('campuses w/o pedoman:', noPed.length, noPed.slice(0, 20).join(','));
const withKer = Object.values(out).filter((k) => k.kerangkaMantra).map((k) => k.slug);
console.log('with kerangkaMantra:', withKer.length);
