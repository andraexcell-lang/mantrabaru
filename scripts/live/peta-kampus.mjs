// Petakan slug live mantrariset.com -> slug lokal (KAMPUS_SLUG) berdasarkan nama kampus.
import { readFileSync, writeFileSync } from 'node:fs';
const h = readFileSync('docs/live-capture/dashboard__member__pedoman-kampus.html', 'utf8');
const re = /\/dashboard\/member\/pedoman-kampus\/([a-z0-9\-]+)"[\s\S]{0,900}?alt="([^"]*)"/g;
const pasangan = [];
let m;
while ((m = re.exec(h))) pasangan.push({ slugLive: m[1], nama: m[2].replace(/^Logo\s+/i, '').trim() });

const { KAMPUS_SLUG } = await import('../../src/lib/seed/akademik.js');
const norm = (s) => s.toLowerCase().replace(/\b(universitas|university|institut|institute|politeknik|sekolah tinggi|stie|stikes|stai|uin|iain|upn)\b/g, '').replace(/[^a-z0-9]/g, '');
const map = {}; const cocok = []; const tidak = [];
for (const p of pasangan) {
  const pn = norm(p.nama);
  let k = KAMPUS_SLUG.find((x) => x.nama.toLowerCase() === p.nama.toLowerCase());
  if (!k) k = KAMPUS_SLUG.find((x) => norm(x.nama) === pn);
  if (!k) k = KAMPUS_SLUG.find((x) => pn && (norm(x.nama).includes(pn) || pn.includes(norm(x.nama))));
  if (k) { map[p.slugLive] = k.slug; cocok.push(`${p.slugLive} -> ${k.slug} (${p.nama})`); }
  else tidak.push(`${p.slugLive} :: ${p.nama}`);
}
writeFileSync('docs/live-capture/_kampus-alias.json', JSON.stringify({ map, tidak }, null, 1), 'utf8');
console.log('pasangan live:', pasangan.length, '| cocok:', cocok.length, '| tidak cocok:', tidak.length);
console.log('\n-- TIDAK COCOK --'); console.log(tidak.join('\n'));
