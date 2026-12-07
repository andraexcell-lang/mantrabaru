import fs from 'node:fs';

const file = process.argv[2] || 'docs/live-capture/fresh/dashboard__member__pedoman-kampus.html';
const html = fs.readFileSync(file, 'utf8');

let teks = '';
for (const m of html.matchAll(/self\.__next_f\.push\((\[.*?\])\)<\/script>/gs)) {
  try {
    const arr = JSON.parse(m[1]);
    if (typeof arr[1] === 'string') teks += arr[1];
  } catch {}
}

const i = teks.indexOf('"kampus":[');
console.log('idx kampus:', i);
const start = teks.indexOf('[', i);
// brace/bracket match
let depth = 0, end = -1, inStr = false, esc = false;
for (let p = start; p < teks.length; p++) {
  const c = teks[p];
  if (inStr) {
    if (esc) esc = false;
    else if (c === '\\') esc = true;
    else if (c === '"') inStr = false;
    continue;
  }
  if (c === '"') inStr = true;
  else if (c === '[') depth++;
  else if (c === ']') { depth--; if (depth === 0) { end = p + 1; break; } }
}
const arrJson = teks.slice(start, end);
const arr = JSON.parse(arrJson);
console.log('jumlah kampus:', arr.length);
console.log('pertama:', JSON.stringify(arr[0]));
console.log('kedua:', JSON.stringify(arr[1]));
console.log('terakhir:', JSON.stringify(arr[arr.length - 1]));

// teratas
const it = teks.indexOf('"teratas":[');
const ts = teks.indexOf('[', it);
let te = teks.indexOf(']', ts);
const teratas = JSON.parse(teks.slice(ts, te + 1));
console.log('teratas:', JSON.stringify(teratas));

fs.writeFileSync('.tmp-live-js/index-kampus.json', JSON.stringify(arr));
console.log('ditulis .tmp-live-js/index-kampus.json', fs.statSync('.tmp-live-js/index-kampus.json').size, 'bytes');
