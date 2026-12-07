import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve('scripts/live/_js');
fs.mkdirSync(OUT, { recursive: true });
const dir = 'docs/live-capture';
const set = new Set();
for (const f of fs.readdirSync(dir)) {
  if (!f.endsWith('.html')) continue;
  const html = fs.readFileSync(path.join(dir, f), 'utf8');
  for (const m of html.matchAll(/(?:src|href)="(\/_next\/static\/chunks\/[^"]+?\.js)"/g)) set.add(m[1]);
}
console.log('unik chunk:', set.size);
let ok = 0, gagal = 0;
for (const u of set) {
  const nama = u.split('/').pop();
  const p = path.join(OUT, nama);
  if (fs.existsSync(p)) { ok++; continue; }
  try {
    const r = await fetch('https://mantrariset.com' + u);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    fs.writeFileSync(p, Buffer.from(await r.arrayBuffer()));
    ok++;
  } catch (e) {
    gagal++;
    console.log('GAGAL', u, e.message);
  }
}
console.log('terunduh:', ok, 'gagal:', gagal);