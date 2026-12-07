// Cetak potongan CSS live berdasarkan offset awal/akhir.
import fs from 'node:fs';
const [f, a, b] = [process.argv[2], Number(process.argv[3] ?? 0), Number(process.argv[4] ?? 1e9)];
const css = fs.readFileSync(f, 'utf8');
console.log(`panjang ${css.length}`);
process.stdout.write(css.slice(a, b));