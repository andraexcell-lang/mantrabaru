import fs from 'node:fs';
const h = fs.readFileSync('docs/live-capture/_ssr-studio-6f.html', 'utf8');
const i = h.indexOf('Selamat! Penelitian Anda sudah selesai');
const s = h.lastIndexOf('<div', i);
let depth = 0, j = s; const re = /<div\b|<\/div>/g; re.lastIndex = s; let m;
while ((m = re.exec(h))) { if (m[0] === '</div>') { depth--; if (depth === 0) { j = re.lastIndex; break; } } else depth++; }
const seg = h.slice(s, j);
console.log(seg);
console.log('\n--- cek kelas ---');
for (const k of ['mb-6 rounded-card border-kotak border-brand-blue/40 bg-brand-blue/5 p-4 text-center font-sans sm:p-6', 'text-3xl', 'mt-2 font-heading text-lg text-brand-dark', 'mt-4 flex flex-wrap justify-center gap-2', 'Buat PPT', 'Buat Pertanyaan Sidang'])
  console.log(h.includes(k) ? 'ADA  ' : 'TIDAK', k);
