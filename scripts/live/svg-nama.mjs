// Pakai: node scripts/live/svg-nama.mjs <nama-capture> [...]
// Cetak nama lucide + class svg berurutan di dalam <main>
import fs from 'node:fs';
import path from 'node:path';
const DIR = 'docs/live-capture';
for (const name of process.argv.slice(2)) {
  const f = path.join(DIR, name + '.html');
  let h = fs.readFileSync(f, 'utf8').replace(/<script[\s\S]*?<\/script>/gi, '');
  const m = h.match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
  const s = m ? m[1] : h;
  const arr = [...s.matchAll(/<svg([^>]*)>/g)].map((x) => {
    const cls = (x[1].match(/class="([^"]*)"/) || [, ''])[1];
    const lucide = (cls.match(/lucide-([a-z0-9-]+)/) || [, '?'])[1];
    return lucide + ' [' + cls + ']';
  });
  console.log('=== ' + name + ' (' + arr.length + ' svg)');
  arr.forEach((a) => console.log('  ' + a));
}
