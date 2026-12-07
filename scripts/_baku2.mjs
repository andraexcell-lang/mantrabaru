// Ekstrak blok "struktur baku" dengan parser sadar-kedalaman (per pendekatan).
import fs from 'node:fs';
const slug = process.argv[2];
const h = fs.readFileSync('docs/live-capture/fresh/dashboard__member__pedoman-kampus__' + slug + '.html', 'utf8');
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
// temukan setiap blok dashed, ambil isinya sampai penutup ul terluar
function blocks(s) {
  const out = [];
  let i = 0;
  const marker = '<div class="rounded-lg border border-dashed border-line p-2">';
  while ((i = s.indexOf(marker, i)) !== -1) {
    // ambil dari setelah marker, cari </div> yang menutup (hitung div)
    let j = i + marker.length, depth = 1;
    while (j < s.length && depth > 0) {
      if (s.startsWith('<div', j)) { depth++; j += 4; }
      else if (s.startsWith('</div>', j)) { depth--; j += 6; }
      else j++;
    }
    out.push(s.slice(i + marker.length, j - 6));
    i = j;
  }
  return out;
}
function items(ulhtml) {
  // ekstrak <li> top-level dalam ulhtml
  const res = [];
  let i = 0;
  while ((i = ulhtml.indexOf('<li>', i)) !== -1) {
    let j = i + 4, depth = 1;
    while (j < ulhtml.length && depth > 0) {
      if (ulhtml.startsWith('<li>', j)) { depth++; j += 4; }
      else if (ulhtml.startsWith('</li>', j)) { depth--; j += 5; }
      else j++;
    }
    res.push(ulhtml.slice(i + 4, j - 5));
    i = j;
  }
  return res;
}
for (const [n, blk] of blocks(h).entries()) {
  const appr = blk.match(/sesuai metode ([^:<]+):/);
  console.log('\n===== BLOK', n + 1, 'pendekatan=', appr ? dec(appr[1]).trim() : '?');
  const uls = blk.indexOf('<ul');
  for (const li of items(blk.slice(uls))) {
    const isBtn = li.trimStart().startsWith('<button');
    const note = li.match(/<div class="mb-1 ml-6[^"]*">([\s\S]*?)<\/div>\s*<\/li>$/);
    const head = dec(li.replace(/<div[\s\S]*<\/div>\s*<\/li>$/, '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
    console.log('  ', isBtn ? '[btn]' : '[dot]', JSON.stringify(head));
    if (note) {
      const nt = dec(note[1].replace(/<\/li>/g, ' ~ ').replace(/<li[^>]*>/g, ' ~ ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
      console.log('        NOTE:', JSON.stringify(nt));
    }
  }
}
