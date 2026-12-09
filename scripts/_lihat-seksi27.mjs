import fs from 'node:fs';
const j = JSON.parse(fs.readFileSync('docs/live-capture/live-naskah-09dbb143-751e-4d62-a514-618c1f349816.json', 'utf8'));
const h = j.seksi[27].html; // 3.5
console.log('judul seksi[27]:', j.seksi[27].judul);
const keys = ['sebagai berikut', 'Pada rumus tersebut', 'Rumus'];
for (const k of keys) {
  const i = h.indexOf(k);
  if (i < 0) { console.log(`[${k}] tidak ada`); continue; }
  console.log(`\n=== "${k}" @${i} ===`);
  console.log(h.slice(i - 60, i + 380));
}
