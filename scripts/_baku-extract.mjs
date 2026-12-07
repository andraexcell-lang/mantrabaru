// Ekstrak dari semua capture live pedoman-kampus: per kartu bab -> (approach, judul, badgeCount, kind, items).
import fs from 'node:fs';
const DIR = 'docs/live-capture/fresh';
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const clean = (s) => dec(s.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

const files = fs.readdirSync(DIR).filter((f) => f.startsWith('dashboard__member__pedoman-kampus__') && f.endsWith('.html'));
const recon = new Map(); // key approach|judul -> Map(itemsKey -> {count, pages:Set})
const jabarkan = new Map(); // detail per page

function cardSplit(main) {
  const marker = '<div class="rounded-card border-kotak border-line bg-card shadow-soft flex min-w-0 flex-col rounded-xl p-3"';
  const parts = [];
  let i = 0;
  while (true) {
    const s = main.indexOf(marker, i);
    if (s < 0) break;
    // find next marker
    const e = main.indexOf(marker, s + marker.length);
    parts.push(main.slice(s, e < 0 ? main.length : e));
    if (e < 0) break;
    i = e;
  }
  return parts;
}

// ambil item dari satu blok baku <ul>...</ul>
function itemsOf(ulHtml) {
  const out = [];
  // pisah <li>...</li> sadar-kedalaman
  const lis = [];
  let i = 0;
  const open = '<li>';
  while (true) {
    const s = ulHtml.indexOf('<li', i);
    if (s < 0) break;
    // hitung sampai </li> berimbang
    let depth = 0, j = s;
    while (j < ulHtml.length) {
      const no = ulHtml.indexOf('<li', j + 3);
      const nc = ulHtml.indexOf('</li>', j + 3);
      if (nc < 0) break;
      if (no >= 0 && no < nc) { depth++; j = no; }
      else { if (depth === 0) { break; } depth--; j = nc; }
    }
    const close = ulHtml.indexOf('</li>', j < s ? s : j);
    lis.push(ulHtml.slice(s, close + 5));
    i = close + 5;
  }
  for (const li of lis) {
    if (li.includes('Terisi otomatis dari judulmu')) {
      // ini note container, bukan item sendiri -> ambil judulnya dari button
    }
    const btn = li.match(/<button[^>]*>([\s\S]*?)<\/button>/);
    if (btn) {
      const txt = clean(btn[1]);
      let tag = 'B';
      const note = li.match(/Terisi otomatis dari judulmu:[\s\S]*?<ul>([\s\S]*?)<\/ul>/);
      if (note) tag = 'B+note';
      out.push({ tag, txt });
    } else {
      const span = li.match(/<span class="flex items-start[^"]*"[^>]*>[\s\S]*?<\/span><\/span>/);
      const dot = li.match(/rounded-full bg-muted-fg\/60[^>]*><\/span>([\s\S]*?)<\/span>/);
      out.push({ tag: 'D', txt: clean(dot ? dot[1] : li) });
    }
  }
  return out;
}

for (const f of files) {
  const kampus = f.replace('dashboard__member__pedoman-kampus__', '').replace('.html', '');
  const h = fs.readFileSync(DIR + '/' + f, 'utf8');
  const m = h.match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
  if (!m) continue;
  const main = m[1];
  // approach default = option with selected
  const sel = main.match(/<option value="([^"]*)" selected=""/);
  const approach = sel ? sel[1] : '(none)';
  const cards = cardSplit(main);
  const per = [];
  for (const c of cards) {
    const badge = (c.match(/rounded-md bg-brand-blue\/10[^>]*>([^<]+)</) || [])[1] || '';
    const judul = (c.match(/mt-1\.5 font-heading text-\[14\.5px\][^>]*>([^<]*)</) || [])[1] || '';
    const nSub = (c.match(/(\d+)<!-- -->\s*sub-bab/) || [])[1] || '';
    const hasBaku = c.includes('disusun baku oleh Mantra');
    const apBaku = (c.match(/disusun baku oleh Mantra sesuai metode ([^:<]*)/) || [])[1] || '';
    let items = [];
    if (hasBaku) {
      const bi = c.indexOf('class="mt-1 space-y-0.5"');
      if (bi >= 0) {
        const ulStart = c.lastIndexOf('<ul', bi);
        const ulEnd = c.indexOf('</ul>', bi);
        items = itemsOf(c.slice(ulStart, ulEnd + 5));
      }
    }
    per.push({ badge, judul, nSub, hasBaku, items });
    if (hasBaku) {
      const key = apBaku.trim() + ' | ' + judul;
      const ikey = items.map((x) => x.tag + ':' + x.txt).join(' || ');
      if (!recon.has(key)) recon.set(key, new Map());
      const mp = recon.get(key);
      if (!mp.has(ikey)) mp.set(ikey, { count: 0, pages: new Set() });
      const o = mp.get(ikey); o.count++;
      if (o.pages.size < 4) o.pages.add(kampus);
    }
  }
  jabarkan.set(kampus, { approach, per });
}

// ringkas varian
let varians = 0, total = 0;
for (const [key, mp] of [...recon.entries()].sort()) {
  total++;
  if (mp.size > 1) {
    varians++;
    console.log('\n### VARIAN', key, '(' + mp.size + ' varian)');
    for (const [ikey, o] of mp) {
      console.log('  x' + o.count, '[' + [...o.pages].join(',') + ']', ikey.slice(0, 240));
    }
  }
}
console.log('\n=== blok baku distinct:', total, '| ber-varians:', varians);
fs.writeFileSync('tmp_baku-jabarkan.json', JSON.stringify(Array.from(jabarkan.entries()), null, 1));
console.log('detail -> tmp_baku-jabarkan.json');
