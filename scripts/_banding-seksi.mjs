import fs from 'fs';
const blok = (f) => {
  const dok = fs.readFileSync(f, 'utf8');
  const paras = [...dok.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((x) => x[0]);
  const teks = (p) => [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('');
  const seksi = [];
  let kini = { judul: '(awal)', n: 0, tbl: 0, gaya: {} };
  paras.forEach((p) => {
    const g = (/<w:pStyle w:val="([^"]+)"/.exec(p) || [])[1] || 'Normal';
    if (g === 'Heading1') { seksi.push(kini); kini = { judul: teks(p).slice(0, 40), n: 0, tbl: 0, gaya: {} }; }
    kini.n += 1;
    kini.gaya[g] = (kini.gaya[g] || 0) + 1;
  });
  seksi.push(kini);
  for (const s of seksi) s.tbl = (dok.slice(0)).length ? 0 : 0;
  return seksi;
};
const a = blok('docs/live-capture/_dxm/live/word/document.xml');
const b = blok('docs/live-capture/_dxm/rep/word/document.xml');
const n = Math.max(a.length, b.length);
for (let i = 0; i < n; i++) {
  const x = a[i] || { judul: '-', n: 0 }, y = b[i] || { judul: '-', n: 0 };
  const beda = x.n !== y.n ? '  <<< BEDA ' + (x.n - y.n) : '';
  console.log(String(i).padStart(2) + ' ' + String(x.n).padStart(4) + '/' + String(y.n).padStart(4) + '  L:' + x.judul + ' | R:' + y.judul + beda);
}