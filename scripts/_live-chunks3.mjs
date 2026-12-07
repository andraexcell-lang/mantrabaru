import fs from 'fs';

const BASE = 'https://mantrariset.com';
const p = '/_next/static/chunks/app/(dashboard)/dashboard/member/pedoman-kampus/[slug]/page-b91ee34735f1dd60.js';
const variants = [
  BASE + p,
  BASE + encodeURI(p),
  BASE + p.replace(/\[/g, '%5B').replace(/\]/g, '%5D'),
  BASE + encodeURIComponent(p),
];
for (const url of variants) {
  try {
    const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 Chrome/131' } });
    const t = await r.text();
    console.log(r.status, t.length, url);
    if (r.status === 200) {
      fs.writeFileSync('.tmp-live-js/page-pedoman.js', t);
      console.log('hasBaku=', t.includes('disusun baku oleh Mantra'), 'hasPendekatan=', t.includes('Pendekatan penelitianmu'));
      break;
    }
  } catch (e) {
    console.log('ERR', url, e.message);
  }
}
