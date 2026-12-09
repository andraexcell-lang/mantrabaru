// Banding dua berkas teks: laporkan baris beda pertama & jumlah baris beda
import fs from 'node:fs';
const [a, b] = process.argv.slice(2);
const bersih = (s) => s.replace(/\r\n/g, '\n').split('\n').map((x) => x.trim()).filter((x) => x !== '');
const A = bersih(fs.readFileSync(a, 'utf8'));
const B = bersih(fs.readFileSync(b, 'utf8'));
const n = Math.max(A.length, B.length);
let beda = 0, ditampilkan = 0;
for (let i = 0; i < n; i++) {
  const x = (A[i] ?? '').trimEnd();
  const y = (B[i] ?? '').trimEnd();
  if (x !== y) {
    beda++;
    if (ditampilkan < 40) {
      console.log(`#${i + 1}\n  A: ${x.slice(0, 160)}\n  B: ${y.slice(0, 160)}`);
      ditampilkan++;
    }
  }
}
console.log(`\nBaris A=${A.length} B=${B.length} | beda=${beda}`);
