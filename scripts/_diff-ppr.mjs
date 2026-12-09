import fs from 'fs';
const baca = (f) => {
  const s = fs.readFileSync(f, 'utf8');
  const ps = s.match(/<w:p>[\s\S]*?<\/w:p>|<w:p\/>/g) || [];
  return ps.map((p) => {
    const st = (p.match(/w:pStyle w:val="([^"]+)"/) || [])[1] || 'Normal';
    const t = (p.match(/<w:t[^>]*>[\s\S]*?<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join('');
    const pr = p.match(/<w:pPr>[\s\S]*?<\/w:pPr>/);
    // untuk paragraf sectPr, ambil juga w:sectPr (tanpa anak) sbg penanda
    const ppr = pr ? pr[0].replace(/\s+/g, ' ').replace(/> </g, '><') : '';
    return { st, t, ppr };
  });
};
const live = baca('docs/live-capture/_dxm/live/word/document.xml');
const rep = baca('docs/live-capture/_dxm/rep/word/document.xml');
console.log('live', live.length, 'rep', rep.length);
let i = 0; let j = 0; let beda = 0;
const peta = new Map();
const contoh = [];
while (i < live.length && j < rep.length) {
  const L = live[i]; const R = rep[j];
  if (L.t === R.t) {
    if (L.ppr !== R.ppr) {
      beda += 1;
      const k = `L:${L.ppr}\n  R:${R.ppr}`;
      peta.set(k, (peta.get(k) || 0) + 1);
      if (contoh.length < 30) contoh.push(`@${i} ${JSON.stringify(L.t.slice(0, 26))}`);
    }
    i += 1; j += 1; continue;
  }
  if (live[i + 1] && live[i + 1].t === R.t) { i += 1; continue; }
  if (rep[j + 1] && rep[j + 1].t === L.t) { j += 1; continue; }
  i += 1; j += 1;
}
console.log('paragraf ber-pPr beda:', beda, '| pola unik:', peta.size);
const urut = [...peta.entries()].sort((a, b) => b[1] - a[1]);
const baris = urut.map(([k, n]) => `x${n}\n  ${k}`);
fs.writeFileSync('docs/live-capture/_diff-ppr.txt', baris.join('\n'));
console.log(baris.slice(0, 12).join('\n'));
