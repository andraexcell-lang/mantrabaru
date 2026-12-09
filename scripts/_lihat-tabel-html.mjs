import fs from 'fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const cari = (o, id) => {
  const st = [o];
  while (st.length) {
    const x = st.pop();
    if (x && typeof x === 'object') {
      if (x.id === id) return x;
      for (const v of Object.values(x)) st.push(v);
    }
  }
  return null;
};
const p = cari(db, '6f36b7fe-3156-45da-8907-df845d161421');
if (!p) { console.log('tidak ketemu'); process.exit(0); }
let n = 0;
const scan = (html, where) => {
  for (const m of String(html).matchAll(/<table[\s\S]*?<\/table>/gi)) {
    n += 1;
    console.log(`\n### TBL${n} @ ${where}  len=${m[0].length}`);
    console.log(m[0].slice(0, 300).replace(/\n/g, ' '));
  }
};
for (const b of p.bab || []) for (const s of b.sub || []) scan(s.konten || '', `bab${b.nomor} ${s.judul}`);
for (const s of p.lampiran?.sub || []) scan(s.konten || '', `lampiran ${s.judul}`);
console.log('\ntotal tabel di HTML:', n);
