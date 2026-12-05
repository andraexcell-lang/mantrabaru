// Ekstrak konten <main> tiap halaman live -> docs/live-capture/_konten.md
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const dir = 'docs/live-capture';
const files = readdirSync(dir).filter((f) => f.startsWith('dashboard__member') && f.endsWith('.html') && !/pedoman-kampus__/.test(f));

function bagianMain(h) {
  let m = h.match(/<main[\s\S]*?<\/main>/i);
  if (!m) return '';
  return m[0];
}
function teks(html) {
  return html
    .replace(/<svg[\s\S]*?<\/svg>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<input([^>]*)>/gi, (_s, a) => {
      const ph = (a.match(/placeholder="([^"]*)"/) || [])[1] || '';
      return `\n⟦input${ph ? ' «' + ph + '»' : ''}⟧\n`;
    })
    .replace(/<textarea([^>]*)>/gi, (_s, a) => {
      const ph = (a.match(/placeholder="([^"]*)"/) || [])[1] || '';
      return `\n⟦textarea${ph ? ' «' + ph + '»' : ''}⟧\n`;
    })
    .replace(/<option[^>]*>([\s\S]*?)<\/option>/gi, ' [opsi:$1]')
    .replace(/<label[^>]*>([\s\S]*?)<\/label>/gi, '\n▪ $1\n')
    .replace(/<[^>]+>/g, '\n')
    .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .split('\n').map((x) => x.trim()).filter(Boolean);
}

const out = [];
for (const f of files.sort()) {
  const h = readFileSync(dir + '/' + f, 'utf8');
  const title = (h.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '';
  const main = bagianMain(h);
  const lines = teks(main);
  out.push(`\n## ${f.replace('dashboard__member', '').replace('.html', '') || '/'}\n`);
  out.push(`title: ${title.replace(' | Mantra Riset', '').trim()}`);
  out.push('---');
  out.push(lines.join(' | '));
}
writeFileSync(dir + '/_konten.md', out.join('\n'), 'utf8');
console.log('Ditulis docs/live-capture/_konten.md —', out.length, 'baris dari', files.length, 'halaman.');
