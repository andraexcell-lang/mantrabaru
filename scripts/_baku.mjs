// Ekstrak blok "struktur baku" dari sebuah capture pedoman: label bab, pendekatan, item sub-bab.
import fs from 'node:fs';
const slug = process.argv[2];
const h = fs.readFileSync('docs/live-capture/fresh/dashboard__member__pedoman-kampus__' + slug + '.html', 'utf8');
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
// selected metode option
const sel = h.match(/<option value="([^"]*)" selected=""/);
console.log('SELECTED metode:', sel ? dec(sel[1]) : '(none)');
const appr = h.match(/disusun baku oleh Mantra sesuai metode ([^:<]+)/);
console.log('APPROACH:', appr ? dec(appr[1]).trim() : '(none)');
// semua blok dashed
const re = /<div class="rounded-lg border border-dashed border-line p-2">([\s\S]*?)<\/ul><\/div>/g;
let m, n = 0;
while ((m = re.exec(h))) {
  n++;
  const blk = m[1];
  const label = blk.match(/disusun baku oleh Mantra sesuai metode ([^:<]+):/);
  console.log('\n--- BLOK', n, 'pendekatan=', label ? dec(label[1]).trim() : '?');
  // items: li berisi button atau span
  const lis = [...blk.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((x) => x[1]);
  for (const li of lis) {
    const isBtn = li.includes('<button');
    const txt = dec(li.replace(/<div[\s\S]*?<\/div>/g, '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
    const note = li.match(/<div class="mb-1 ml-6 mr-1\.5 rounded-md bg-brand-blue\/\[0\.04\] px-2 py-1">([\s\S]*?)<\/div>/);
    const noteTeks = note ? dec(note[1].replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<li[^>]*>/g, ' | ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()) : '';
    console.log('   ', isBtn ? '[btn]' : '[dot]', JSON.stringify(txt), noteTeks ? ('NOTE: ' + JSON.stringify(noteTeks)) : '');
  }
}
if (!n) console.log('(tidak ada blok baku)');
