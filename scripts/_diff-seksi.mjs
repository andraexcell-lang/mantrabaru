import fs from 'fs';
const ambil = (f) => {
  const dok = fs.readFileSync(f, 'utf8');
  const paras = [...dok.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((x) => x[0]);
  const teks = (p) => [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('');
  const hasil = [];
  let kini = { judul: '(awal)', isi: [] };
  paras.forEach((p) => {
    const g = (/<w:pStyle w:val="([^"]+)"/.exec(p) || [])[1] || 'Normal';
    const t = teks(p);
    if (g === 'Heading1') { hasil.push(kini); kini = { judul: t.slice(0, 30), isi: [] }; }
    kini.isi.push({ g, t });
  });
  hasil.push(kini);
  return hasil;
};
const L = ambil('docs/live-capture/_dxm/live/word/document.xml');
const R = ambil('docs/live-capture/_dxm/rep/word/document.xml');
const out = [];
for (let s = 0; s < Math.max(L.length, R.length); s++) {
  const a = (L[s] || { judul: '-', isi: [] }).isi, b = (R[s] || { judul: '-', isi: [] }).isi;
  const jl = (L[s] || {}).judul, jr = (R[s] || {}).judul;
  let beda = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const x = a[i], y = b[i];
    const sx = x ? x.g + '|' + x.t : '(habis)';
    const sy = y ? y.g + '|' + y.t : '(habis)';
    if (sx !== sy) beda.push(i + ' L:' + sx.slice(0, 90) + ' || R:' + sy.slice(0, 90));
  }
  out.push('### ' + s + ' L=' + a.length + ' R=' + b.length + ' |L:' + jl + ' |R:' + jr + ' | beda=' + beda.length);
  beda.slice(0, 6).forEach((x) => out.push('   ' + x));
}
fs.writeFileSync('docs/live-capture/_diff-seksi.txt', out.join('\n'), 'utf8');
console.log(out.join('\n').slice(0, 6000));