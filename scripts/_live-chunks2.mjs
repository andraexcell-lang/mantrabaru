import fs from 'fs';
import path from 'path';

const BASE = 'https://mantrariset.com';
const chunks = [
  ['/_next/static/chunks/app/(dashboard)/dashboard/member/pedoman-kampus/%5Bslug%5D/page-b91ee34735f1dd60.js', 'page-pedoman.js'],
  ['/_next/static/chunks/2941-9de173a0b3ae82e6.js', '2941.js'],
  ['/_next/static/chunks/9260-e83adf6938b2d58d.js', '9260.js'],
  ['/_next/static/chunks/8409-fa5501d4d121a2b2.js', '8409.js'],
  ['/_next/static/chunks/6119-3998fb059edda216.js', '6119.js'],
];
const dir = '.tmp-live-js';
fs.mkdirSync(dir, { recursive: true });
for (const [c, name] of chunks) {
  const url = BASE + c.replace(/\(/g, '%28').replace(/\)/g, '%29');
  const out = path.join(dir, name);
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 Chrome/131' } });
      const t = await r.text();
      fs.writeFileSync(out, t);
      console.log(r.status, t.length, name, '| hasPendekatan=', t.includes('Pendekatan penelitianmu'), '| hasBaku=', t.includes('disusun baku oleh Mantra'));
      break;
    } catch (e) {
      console.log('ERR try', attempt, name, e.message);
      await new Promise((s) => setTimeout(s, 1500));
    }
  }
}
