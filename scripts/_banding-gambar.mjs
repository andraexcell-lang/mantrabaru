import fs from 'node:fs';
import crypto from 'node:crypto';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
const semua = [];
const telusuri = (o) => {
  if (typeof o === 'string') {
    for (const m of o.matchAll(/data:image\/(\w+);base64,([A-Za-z0-9+/=]+)/g)) semua.push({ tipe: m[1], b64: m[2] });
    return;
  }
  if (Array.isArray(o)) return o.forEach(telusuri);
  if (o && typeof o === 'object') return Object.values(o).forEach(telusuri);
};
telusuri(p);
console.log('jumlah gambar di konten:', semua.length);
const hash = (b) => crypto.createHash('sha1').update(b).digest('hex').slice(0, 12);
for (const [i, g] of semua.entries()) {
  const buf = Buffer.from(g.b64, 'base64');
  console.log(`konten#${i + 1}: ${g.tipe} ${buf.length} b  sha1=${hash(buf)}`);
}
// live media hash
const dir = 'docs/live-capture/_dxm/live-media';
for (const f of fs.readdirSync(dir)) {
  const b = fs.readFileSync(`${dir}/${f}`);
  console.log(`live ${f}: ${b.length} b  sha1=${hash(b)}`);
}
