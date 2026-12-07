// Pakai: node scripts/live/ringkas-main.mjs <nama> [...]
// Cetak potongan awal <main> + jumlah kelas/teks
import fs from 'node:fs';
import path from 'node:path';
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
for (const name of process.argv.slice(2)) {
  let h = fs.readFileSync(path.join('docs/live-capture', name + '.html'), 'utf8').replace(/<script[\s\S]*?<\/script>/gi, '');
  const m = h.match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
  let s = m ? m[1] : '(tanpa main)';
  const kelas = (s.match(/class="/g) || []).length;
  const teks = (s.replace(/<[^>]+>/g, '\u0001').split('\u0001').map((t) => dec(t).replace(/\s+/g, ' ').trim()).filter(Boolean)).length;
  const r = s.replace(/<svg[\s\S]*?<\/svg>/g, '<svg/>').replace(/\s+/g, ' ');
  console.log('=== ' + name + ' | kelas ' + kelas + ' | teks ' + teks + ' | main ' + (m ? m[1].length : 0));
  console.log(r.slice(0, 900));
  console.log('');
}
