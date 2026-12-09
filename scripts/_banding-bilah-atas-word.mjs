// Banding bilah atas (bar #446995) live vs replika.
import fs from 'node:fs';

function bilahAtas(html) {
  const i = html.indexOf('background-color:#446995');
  if (i < 0) return '';
  const start = html.lastIndexOf('<div', i);
  // ambil 6000 char ke depan lalu potong pada penanda area editor
  let s = html.slice(start, start + 9000);
  const potong = ['<iframe', '<div class="flex h-full w-full flex-col', '<div class="relative min-h-0 flex-1"'];
  for (const p of potong) { const k = s.indexOf(p); if (k > 0) { s = s.slice(0, k); break; } }
  return s;
}
const kelas = (s) => [...s.matchAll(/class="([^"]*)"/g)].map((m) => m[1].replace(/\s+/g, ' ').trim()).filter(Boolean);
const teks = (s) => [...s.matchAll(/>([^<>]+)</g)].map((m) => m[1].replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()).filter((t) => t && !t.startsWith('<!--'));

const live = bilahAtas(fs.readFileSync('docs/live-capture/live-word-main.html', 'utf8'));
const rep = bilahAtas(fs.readFileSync('docs/live-capture/_replika-word-dom.html', 'utf8'));
const kl = kelas(live), kr = kelas(rep);
const tl = teks(live), tr = teks(rep);

console.log('== KELAS: live', kl.length, '| replika', kr.length);
const setL = new Set(kl), setR = new Set(kr);
const hanyaLive = [...setL].filter((x) => !setR.has(x));
const hanyaRep = [...setR].filter((x) => !setL.has(x));
console.log('-- kelas hanya di live:', hanyaLive.length);
hanyaLive.slice(0, 20).forEach((x) => console.log('   L>', x.slice(0, 130)));
console.log('-- kelas hanya di replika:', hanyaRep.length);
hanyaRep.slice(0, 20).forEach((x) => console.log('   R>', x.slice(0, 130)));

console.log('\n== TEKS');
console.log('live  :', tl.join(' | ').slice(0, 700));
console.log('replika:', tr.join(' | ').slice(0, 700));
