import fs from 'fs';
const baca = (f) => {
  const s = fs.readFileSync(f, 'utf8');
  const ps = s.match(/<w:p>[\s\S]*?<\/w:p>|<w:p\/>/g) || [];
  return ps.map((p) => {
    const st = (p.match(/w:pStyle w:val="([^"]+)"/) || [])[1] || 'Normal';
    const t = (p.match(/<w:t[^>]*>[\s\S]*?<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join('');
    return { st, t };
  });
};
const live = baca('docs/live-capture/_dxm/live/word/document.xml');
const rep = baca('docs/live-capture/_dxm/rep/word/document.xml');
console.log('live', live.length, 'rep', rep.length);
// Bandingkan berurutan; jika panjang beda, cari titik sisipan.
let i = 0; let j = 0; let beda = 0;
const catat = [];
while (i < live.length && j < rep.length) {
  const L = live[i]; const R = rep[j];
  if (L.t === R.t) { i += 1; j += 1; continue; }
  beda += 1;
  if (catat.length < 200) catat.push(`@L${i}/R${j} [${L.st}/${R.st}]\n  L: ${JSON.stringify(L.t.slice(0, 120))}\n  R: ${JSON.stringify(R.t.slice(0, 120))}`);
  // coba sinkron: kalau live[i+1]==rep[j] -> ada paragraf ekstra di replika
  if (live[i + 1] && live[i + 1].t === R.t) { i += 1; continue; }
  if (rep[j + 1] && rep[j + 1].t === L.t) { j += 1; continue; }
  i += 1; j += 1;
}
console.log('total beda titik:', beda);
fs.writeFileSync('docs/live-capture/_diff-paragraf.txt', catat.join('\n'));
console.log(catat.slice(0, 40).join('\n'));
