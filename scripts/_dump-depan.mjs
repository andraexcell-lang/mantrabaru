import fs from 'fs';
const dump = (nama, f) => {
  const dok = fs.readFileSync(f, 'utf8');
  const paras = [...dok.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((x) => x[0]);
  const teks = (p) => [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('');
  console.log('########## ' + nama);
  let aktif = true, seksi = 0;
  paras.forEach((p, i) => {
    const g = (/<w:pStyle w:val="([^"]+)"/.exec(p) || [])[1] || 'Normal';
    if (g === 'Heading1') seksi += 1;
    if (seksi > 3) return;
    const t = teks(p);
    console.log(String(i).padStart(4) + ' ' + g.padEnd(10) + ' |' + t.slice(0, 100) + '|');
  });
};
dump('LIVE', 'docs/live-capture/_dxm/live/word/document.xml');
dump('REPLIKA', 'docs/live-capture/_dxm/rep/word/document.xml');