import fs from 'fs';
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const bersih = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, '');
const mainOf = (h) => { const m = bersih(h).match(/<main\b[^>]*>([\s\S]*?)<\/main>/); return m ? m[1] : ''; };
const norm = (s) => ({
  kelas: [...s.matchAll(/class="([^"]*)"/g)].map((m) => m[1].trim().replace(/\s+/g, ' ')),
  teks: s.replace(/<[^>]+>/g, '\u0001').split('\u0001').map((t) => dec(t).replace(/\s+/g, ' ').trim()).filter(Boolean),
});
const ids = process.argv.slice(2);
for (const id of ids) {
  const fresh = fs.readFileSync('docs/live-capture/fresh/dashboard__member__studio__' + id + '.html', 'utf8');
  const liveMain = mainOf(fresh);
  const rec = fs.readFileSync('public/rekaman/studio/' + id + '.html', 'utf8');
  const a = norm(liveMain), b = norm(rec);
  console.log(`\n== ${id}  fresh-main=${liveMain.length}b  rec=${rec.length}b  | liveK/T ${a.kelas.length}/${a.teks.length}  recK/T ${b.kelas.length}/${b.teks.length}`);
  // first divergence in teks
  let i = 0; const n = Math.min(a.teks.length, b.teks.length);
  while (i < n && a.teks[i] === b.teks[i]) i++;
  console.log('  first teks diff @', i, i < n ? `live=${JSON.stringify(a.teks[i].slice(0,80))} rec=${JSON.stringify(b.teks[i].slice(0,80))}` : '(prefix equal; lengths differ)');
  let k = 0; const m = Math.min(a.kelas.length, b.kelas.length);
  while (k < m && a.kelas[k] === b.kelas[k]) k++;
  console.log('  first kelas diff @', k, k < m ? `live=${JSON.stringify(a.kelas[k].slice(0,80))} rec=${JSON.stringify(b.kelas[k].slice(0,80))}` : '(prefix equal)');
}
