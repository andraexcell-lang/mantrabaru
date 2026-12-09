import fs from 'node:fs';

const dok = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const paras = [...dok.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((m) => m[0]);
const teks = (p) => (p.match(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join('');
let n = 0;
paras.forEach((p, i) => {
  if (/<w:drawing>/.test(p)) {
    n += 1;
    const sebelum = [], sesudah = [];
    for (let j = i - 1; j >= 0 && sebelum.length < 3; j -= 1) { const t = teks(paras[j]).trim(); if (t) sebelum.unshift(t); }
    for (let j = i + 1; j < paras.length && sesudah.length < 3; j += 1) { const t = teks(paras[j]).trim(); if (t) sesudah.push(t); }
    console.log(`--- gambar ${n} ---`);
    console.log('  sebelum:', sebelum.join(' || ').slice(0, 160));
    console.log('  sesudah:', sesudah.join(' || ').slice(0, 160));
  }
});
console.log('total drawing:', n);
