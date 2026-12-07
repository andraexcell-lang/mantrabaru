// Unduh semua berkas font yang dirujuk CSS live ke public/fonts, dan tulis src/app/live-font.css
// dengan URL yang sudah diarahkan ke /fonts/<nama>.
import fs from 'node:fs';

const asal = 'https://mantrariset.com';
const cssSumber = fs.readFileSync('scripts/live/_css/936c5edf7318a383.css', 'utf8');
const nama = [...new Set([...cssSumber.matchAll(/\/_next\/static\/media\/([^)"']+\.woff2)/g)].map((m) => m[1]))];
console.log(nama.length + ' berkas font unik:', nama.join(', '));

fs.mkdirSync('public/fonts', { recursive: true });
for (const n of nama) {
  const r = await fetch(`${asal}/_next/static/media/${n}`);
  if (!r.ok) throw new Error(`${n}: HTTP ${r.status}`);
  const b = Buffer.from(await r.arrayBuffer());
  fs.writeFileSync(`public/fonts/${n}`, b);
  console.log('  ', n, b.length, 'byte');
}

const cssTulis = `/* ============================================================================
   FONT LIVE (disalin dari /_next/static/css/936c5edf7318a383.css mantrariset.com)
   Live memakai next/font: Inter (diberi nama variabel --font-jakarta) + metrik fallback
   "Inter Fallback" (local Arial). Berkas .woff2 ada di public/fonts/.
   Jangan diedit manual: rakit ulang dengan node scripts/live/_rakit-font.mjs
   ============================================================================ */
` + cssSumber.replaceAll('/_next/static/media/', '/fonts/').trim() + '\n';
fs.writeFileSync('src/app/live-font.css', cssTulis);
console.log('src/app/live-font.css:', cssTulis.length, 'byte');