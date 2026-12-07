import fs from 'node:fs';
const D = 'docs/live-capture/fresh';
const files = fs.readdirSync(D).filter((f) => f.startsWith('dashboard__member__pedoman-kampus__') && f.endsWith('.html'));
const rows = [];
for (const f of files) {
  const k = f.replace('dashboard__member__pedoman-kampus__', '').replace('.html', '');
  const h = fs.readFileSync(D + '/' + f, 'utf8');
  const m = h.match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
  const main = m ? m[1] : h;
  const selRow = (main.match(/shadow-soft grid gap-3 rounded-xl p-3 (sm:grid-cols-\d+)/) || [])[1] || 'none';
  const cardsGrid = (main.match(/grid items-stretch gap-3 sm:grid-cols-2 md:grid-cols-3 (xl:grid-cols-\d+)/) || [])[1] || 'none';
  const hasApproach = main.includes('Pendekatan penelitianmu');
  const apSel = hasApproach ? (main.match(/Pendekatan penelitianmu<\/span><select[\s\S]*?<option value="([^"]*)" selected=""/) || [])[1] : (main.match(/sesuai metode ([^:<]*)/) || [])[1];
  const cards = (main.match(/rounded-card border-kotak border-line bg-card shadow-soft flex min-w-0 flex-col rounded-xl p-3/g) || []).length;
  const nLabel = (main.match(/text-xs font-semibold text-muted-fg">Dokumen pedoman \((\d+)/) || [])[1] || '';
  const selCount = (main.match(/<span class="text-xs font-semibold text-muted-fg">/g) || []).length;
  rows.push({ k, selRow, cardsGrid, hasApproach, apSel: (apSel || '').trim(), cards, nLabel, selCount });
}
for (const r of rows) console.log([r.k, r.selRow, 'cardsGrid=' + r.cardsGrid, 'cards=' + r.cards, 'sel=' + r.selCount, r.hasApproach ? 'AP:' + r.apSel : '-', r.nLabel ? 'DOC:' + r.nLabel : ''].join('\t'));
fs.writeFileSync('tmp_pedoman-view.json', JSON.stringify(rows, null, 1));
console.log('\nwrote tmp_pedoman-view.json', rows.length);
