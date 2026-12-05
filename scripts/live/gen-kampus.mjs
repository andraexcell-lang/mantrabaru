// Hasilkan src/lib/seed/kampus-live.js (daftar kampus persis mantrariset.com).
import { readFileSync, writeFileSync } from 'node:fs';
const h = readFileSync('docs/live-capture/dashboard__member__pedoman-kampus.html', 'utf8');

const re = /href="\/dashboard\/member\/pedoman-kampus\/([a-z0-9\-]+)"([\s\S]*?)<\/a>/g;
const seen = new Set(); const list = [];
let m;
while ((m = re.exec(h))) {
  const slug = m[1]; const blok = m[2];
  if (seen.has(slug)) continue; seen.add(slug);
  const nama = (blok.match(/alt="Logo ([^"]*)"/) || [])[1] || (blok.match(/font-semibold[^>]*>([^<]+)</) || [])[1] || slug;
  const kota = (blok.match(/text-xs text-muted-fg">([^<]+)</) || [])[1] || '';
  const tersedia = !/Pedoman belum tersedia/.test(blok);
  list.push({ slug, nama: nama.replace(/^Logo\s+/i, '').trim(), kota: kota.trim(), tersedia });
}
const teratas = list.slice(0, 12).map((k) => k.slug);
const js = `// Daftar kampus persis mantrariset.com (hasil ekstraksi /dashboard/member/pedoman-kampus).
export const KAMPUS_LIVE = ${JSON.stringify(list, null, 1)};

export const KAMPUS_TERATAS = ${JSON.stringify(teratas)};
`;
writeFileSync('src/lib/seed/kampus-live.js', js, 'utf8');
console.log('ditulis src/lib/seed/kampus-live.js —', list.length, 'kampus;', list.filter((k) => k.tersedia).length, 'berpedoman.');
