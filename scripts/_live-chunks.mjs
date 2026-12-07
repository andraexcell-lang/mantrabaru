import fs from 'fs';
import path from 'path';

const BASE = 'https://mantrariset.com';
const chunks = [
  '/_next/static/chunks/app/(dashboard)/dashboard/member/pedoman-kampus/%5Bslug%5D/page-b91ee34735f1dd60.js',
  '/_next/static/chunks/2941-9de173a0b3ae82e6.js',
  '/_next/static/chunks/9260-e83adf6938b2d58d.js',
  '/_next/static/chunks/8409-fa5501d4d121a2b2.js',
  '/_next/static/chunks/6119-3998fb059edda216.js',
  '/_next/static/chunks/6609-ecc31aa4de75e828.js',
  '/_next/static/chunks/3794-04350b0fcecd82e5.js',
];
const dir = '.tmp-live-js';
fs.mkdirSync(dir, { recursive: true });
for (const c of chunks) {
  const url = BASE + c;
  const out = path.join(dir, c.replace(/[\/%\[\]()]/g, '_').slice(-80));
  try {
    const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 Chrome/131' } });
    const t = await r.text();
    fs.writeFileSync(out, t);
    console.log(r.status, t.length, out, '| hasPendekatan=', t.includes('Pendekatan penelitianmu'), '| hasStrukturBaku=', t.includes('disusun baku oleh Mantra'));
  } catch (e) {
    console.log('ERR', url, e.message);
  }
}
