import fs from 'node:fs';
const s = fs.readFileSync('docs/live-capture/_docspace-root.html', 'utf8');
console.log('panjang:', s.length);
const t = s.match(/<title>[\s\S]*?<\/title>/i);
console.log('title:', t ? t[0] : '(tak ada)');
for (const m of s.matchAll(/(?:mantra|DocSpace|portal|n1vfw7)[^<>"]{0,80}/gi)) {
  console.log(' *', m[0]);
}
