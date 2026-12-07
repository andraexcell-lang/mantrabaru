// Untuk setiap halaman, ekstrak: judul bab + daftar baku + fakta doc (jenis, jenjang, jumlah bab), untuk cari pola varian.
import fs from 'node:fs';
const d = 'docs/live-capture/fresh';
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
function blocks(s) {
  const out = []; let i = 0;
  const marker = '<div class="rounded-lg border border-dashed border-line p-2">';
  while ((i = s.indexOf(marker, i)) !== -1) {
    let j = i + marker.length, depth = 1;
    while (j < s.length && depth > 0) { if (s.startsWith('<div', j)) { depth++; j += 4; } else if (s.startsWith('</div>', j)) { depth--; j += 6; } else j++; }
    out.push([i, s.slice(i + marker.length, j - 6)]); i = j;
  }
  return out;
}
function items(ul) { const res = []; let i = 0; while ((i = ul.indexOf('<li>', i)) !== -1) { let j = i + 4, depth = 1; while (j < ul.length && depth > 0) { if (ul.startsWith('<li>', j)) { depth++; j += 4; } else if (ul.startsWith('</li>', j)) { depth--; j += 5; } else j++; } res.push(ul.slice(i + 4, j - 5)); i = j; } return res; }
const target = process.argv[2]; // substring judul bab
for (const f of fs.readdirSync(d)) {
  if (!f.startsWith('dashboard__member__pedoman-kampus__')) continue;
  const h = fs.readFileSync(d + '/' + f, 'utf8');
  const nama = f.replace('dashboard__member__pedoman-kampus__', '').replace('.html', '');
  const nBab = (h.match(/<span class="rounded-md bg-brand-blue\/10 px-1.5 py-0.5 text-brand-blue">/g) || []).length;
  for (const [start, blk] of blocks(h)) {
    const appr = blk.match(/sesuai metode ([^:<]+):/); if (!appr) continue;
    const approach = dec(appr[1]).trim();
    const sebelum = h.slice(Math.max(0, start - 1500), start);
    const ps = [...sebelum.matchAll(/<p class="mt-1\.5 font-heading[^"]*">([^<]+)<\/p>/g)];
    const judul = ps.length ? dec(ps[ps.length - 1][1]).trim() : '?';
    if (!judul.toLowerCase().includes(target.toLowerCase())) continue;
    const uls = blk.indexOf('<ul');
    const list = items(blk.slice(uls)).map((li) => (li.trimStart().startsWith('<button') ? 'B:' : 'D:') + dec(li.replace(/<div[\s\S]*<\/div>\s*<\/li>$/, '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()));
    console.log(nama.padEnd(16), '| bab=' + nBab, '|', approach, '|', judul, '|', list.map((x) => x.slice(0, 22)).join(' , '));
  }
}
