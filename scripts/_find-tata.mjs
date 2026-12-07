import fs from 'fs';
import path from 'path';
const dir = 'docs/live-capture/fresh';
const files = fs.readdirSync(dir).filter((f) => f.startsWith('dashboard__member__pedoman-kampus__') && f.endsWith('.html'));

function decodedOf(h) {
  let decoded = '';
  const re = /self\.__next_f\.push\((\[.*?\])\)<\/script>/gs;
  let m;
  while ((m = re.exec(h))) {
    try { const arr = JSON.parse(m[1]); if (typeof arr[1] === 'string') decoded += arr[1]; } catch (e) {}
  }
  return decoded;
}
// find one page with 'tata'
for (const f of files) {
  const h = fs.readFileSync(path.join(dir, f), 'utf8');
  if (!h.includes('Bukan bab \u2014 disusun saat ekspor')) continue;
  const dec = decodedOf(h);
  const i = dec.indexOf('"tata"');
  console.log('FILE', f, 'tata idx', i);
  if (i >= 0) console.log(dec.slice(i - 600, i + 400));
  break;
}
// also show structure of varian in payload
for (const f of files.slice(0, 1)) {
  const dec = decodedOf(fs.readFileSync(path.join(dir, f), 'utf8'));
  const i = dec.indexOf('"varian"');
  console.log('\nVARIAN@', i, dec.slice(i, i + 600));
}
