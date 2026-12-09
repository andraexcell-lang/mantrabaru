import fs from 'fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = (db.proyek || db.projects).find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
const lis = [...db.seksi ? [] : []];
const live = JSON.parse(fs.readFileSync('docs/live-capture/live-naskah-09dbb143-751e-4d62-a514-618c1f349816.json', 'utf8'));
const h = live.seksi[37].html;
const liLive = [...h.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => m[1].replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').trim());
console.log('live li count:', liLive.length);
const ref = p.referensi || [];
console.log('db ref count:', ref.length);
const teksRef = (r) => r.teks || [r.penulis, r.tahun ? `(${r.tahun}).` : '', r.judul ? `${r.judul}.` : '', r.sumber ? `${r.sumber}.` : '', r.doi || ''].filter(Boolean).join(' ');
for (let i = 0; i < Math.max(liLive.length, ref.length); i += 1) {
  const L = (liLive[i] || '').replace(/\s+/g, ' ').slice(0, 90);
  const R = (teksRef(ref[i] || {}) || '').replace(/\s+/g, ' ').slice(0, 90);
  if (L !== R) console.log(i, '\n  L:', JSON.stringify(L), '\n  R:', JSON.stringify(R));
}
