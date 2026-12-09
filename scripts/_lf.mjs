// Normalisasi akhir baris berkas menjadi LF (aman untuk UTF-8).
import fs from 'node:fs';
for (const f of process.argv.slice(2)) {
  const t = fs.readFileSync(f, 'utf8');
  const n = t.replace(/\r\n/g, '\n');
  if (n !== t) { fs.writeFileSync(f, n); console.log('LF:', f); } else console.log('tetap:', f);
}