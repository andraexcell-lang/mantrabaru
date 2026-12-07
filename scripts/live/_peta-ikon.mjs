// Petakan tiap <a>/<button>/<div> di berkas hasil _ppbody: label/href + nama ikon.
// Pakai: node scripts/live/_peta-ikon.mjs <berkas-pretty>
import fs from 'node:fs';
const file = process.argv[2];
const lines = fs.readFileSync(file, 'utf8').split('\n');
let buf = [], head = '';
const flush = () => {
  if (!head) return;
  const luc = [...buf.join('\n').matchAll(/lucide-([a-z0-9-]+)/g)].map((m) => m[1]);
  const img = [...buf.join('\n').matchAll(/<img[^>]*src="([^"]*)"/g)].map((m) => m[1]);
  const teks = buf.join(' ').replace(/<[^>]+>/g, ' ').replace(/<!--[\s\S]*?-->/g, ' ').replace(/\s+/g, ' ').trim();
  console.log(`${head}\n    ikon: ${luc.join(', ') || '-'}   img: ${img.join(', ') || '-'}   teks: ${teks.slice(0, 90)}`);
  buf = [];
};
for (const l of lines) {
  const t = l.replace(/^\s*\d+\s/, '');
  if (/^<(a|button|div|span|p|h4|form|nav|aside|main|footer|header)\b/.test(t)) { flush(); head = t.slice(0, 150); continue; }
  if (t.startsWith('</')) continue;
  if (head) buf.push(t);
}
flush();
