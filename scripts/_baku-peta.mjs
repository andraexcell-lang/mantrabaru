// Bangun peta (pendekatan, judulBab) -> daftar struktur baku, dari semua capture pedoman.
import fs from 'node:fs';
const d = 'docs/live-capture/fresh';
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
function blocks(s) {
  const out = [];
  let i = 0;
  const marker = '<div class="rounded-lg border border-dashed border-line p-2">';
  while ((i = s.indexOf(marker, i)) !== -1) {
    let j = i + marker.length, depth = 1;
    while (j < s.length && depth > 0) {
      if (s.startsWith('<div', j)) { depth++; j += 4; }
      else if (s.startsWith('</div>', j)) { depth--; j += 6; }
      else j++;
    }
    out.push([i, j, s.slice(i + marker.length, j - 6)]);
    i = j;
  }
  return out;
}
function items(ul) {
  const res = []; let i = 0;
  while ((i = ul.indexOf('<li>', i)) !== -1) {
    let j = i + 4, depth = 1;
    while (j < ul.length && depth > 0) {
      if (ul.startsWith('<li>', j)) { depth++; j += 4; }
      else if (ul.startsWith('</li>', j)) { depth--; j += 5; }
      else j++;
    }
    res.push(ul.slice(i + 4, j - 5)); i = j;
  }
  return res;
}
const peta = {};
for (const f of fs.readdirSync(d)) {
  if (!f.startsWith('dashboard__member__pedoman-kampus__')) continue;
  const h = fs.readFileSync(d + '/' + f, 'utf8');
  const bs = blocks(h);
  if (!bs.length) continue;
  const nama = f.replace('dashboard__member__pedoman-kampus__', '').replace('.html', '');
  for (const [start, , blk] of bs) {
    const appr = blk.match(/sesuai metode ([^:<]+):/);
    if (!appr) continue;
    const approach = dec(appr[1]).trim();
    // cari judul bab terdekat sebelumnya
    const sebelum = h.slice(Math.max(0, start - 1500), start);
    const ps = [...sebelum.matchAll(/<p class="mt-1\.5 font-heading[^"]*">([^<]+)<\/p>/g)];
    const judul = ps.length ? dec(ps[ps.length - 1][1]).trim() : '?';
    const uls = blk.indexOf('<ul');
    const list = items(blk.slice(uls)).map((li) => {
      const isBtn = li.trimStart().startsWith('<button');
      const head = dec(li.replace(/<div[\s\S]*<\/div>\s*<\/li>$/, '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
      return (isBtn ? 'B:' : 'D:') + head;
    });
    const key = approach + ' || ' + judul;
    if (!peta[key]) peta[key] = {};
    peta[key][JSON.stringify(list)] = (peta[key][JSON.stringify(list)] || 0) + 1;
  }
}
for (const k of Object.keys(peta).sort()) {
  const vars = Object.entries(peta[k]).sort((a, b) => b[1] - a[1]);
  console.log('\n### ' + k, ' (' + vars.reduce((a, x) => a + x[1], 0) + ' sampel, ' + vars.length + ' varian)');
  for (const [list, c] of vars) console.log('   x' + c, list);
}
