import fs from 'node:fs';
const j = JSON.parse(fs.readFileSync('docs/live-capture/live-naskah-09dbb143-751e-4d62-a514-618c1f349816.json', 'utf8'));
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
const rep = [];
for (const b of p.bab || []) for (const s of b.sub || []) rep.push(s.konten || '');
const repAll = rep.join('\n').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const tag = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
console.log('=== heading tersemat di live html ===');
let n = 0;
for (const s of j.seksi || []) {
  const h = [...String(s.html).matchAll(/<(h[1-6][\s>][^>]*)>([\s\S]*?)<\/h[1-6]>/gi)];
  for (const x of h) {
    n++;
    const t = tag(x[2]);
    const ada = repAll.includes(t.slice(0, 40));
    console.log((ada ? 'ADA ' : 'HILANG'), '<' + x[1].split(/\s|>/)[0] + '>', t.slice(0, 70));
  }
}
console.log('total heading tersemat:', n);
console.log('\n=== judul seksi live vs sub replika ===');
console.log('live seksi:', (j.seksi || []).length, '| replika sub:', rep.length);
