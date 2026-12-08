import fs from 'node:fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const kata = (h) => String(h || '').replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
for (const id of ['507d9b82-cc64-43b4-bcb0-a263961d9fee', 'b11caa84-f3ce-443d-9153-ed3ba0d56de7']) {
  const p = db.proyek.find((x) => x.id === id);
  console.log('==', p.metode, '|', p.judul, '| progres', p.progres + '%', '| id', id);
  for (const b of p.bab) {
    const k = b.sub.reduce((a, s) => a + kata(s.konten), 0);
    const subs = b.sub.map((s) => `${s.judul.split(' ')[0]} ${kata(s.konten)}k`).join(', ');
    console.log(`   Bab ${b.nomor} ${b.judul} — ${k} kata [${subs}]`);
  }
  console.log('   TOTAL Bab1-3:', p.bab.filter((b) => b.nomor <= 3).reduce((a, b) => a + b.sub.reduce((x, s) => x + kata(s.konten), 0), 0), 'kata');
}