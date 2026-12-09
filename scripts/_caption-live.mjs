import fs from 'node:fs';
const s = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
// Pisah per paragraf, ambil teksnya
const paras = [...s.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((m) => m[0]);
const teks = (p) => [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('');
const gaya = (p) => (p.match(/w:pStyle w:val="([^"]+)"/) || [])[1] || '';
const capt = [];
paras.forEach((p, i) => {
  const g = gaya(p);
  const t = teks(p).trim();
  if (/^(Tabel|Gambar|TABEL|GAMBAR)/.test(t) || g === 'Caption' || g === 'TableofFigures') capt.push([i, g || '-', t]);
});
console.log('kandidat caption:', capt.length);
capt.forEach(([i, g, t]) => console.log(g.padEnd(16), t.slice(0, 90)));
