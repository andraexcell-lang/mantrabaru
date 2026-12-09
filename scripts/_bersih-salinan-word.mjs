// Bersihkan salinan hasil suntingan ONLYOFFICE (bukti uji) supaya dokumen
// kembali memakai mesin DOCX segar (versi 1).
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join(process.cwd(), '.data', 'mantra-word');
const PROYEK = '6f36b7fe-3156-45da-8907-df845d161421';

if (fs.existsSync(DIR)) {
  const berkas = fs.readdirSync(DIR);
  console.log('berkas salinan:', JSON.stringify(berkas));
  for (const f of berkas) {
    if (f.startsWith(PROYEK)) { fs.unlinkSync(path.join(DIR, f)); console.log('  dihapus:', f); }
  }
} else {
  console.log('folder salinan belum ada:', DIR);
}

const jdb = path.join(process.cwd(), '.data', 'db.json');
const db = JSON.parse(fs.readFileSync(jdb, 'utf8'));
const p = (db.proyek || []).find((x) => x.id === PROYEK);
if (p) {
  console.log('wordVersi sebelum:', p.wordVersi, '| wordSnap:', p.wordSnap);
  p.wordVersi = 1;
  p.wordSnap = null;
  fs.writeFileSync(jdb, JSON.stringify(db, null, 2));
  console.log('wordVersi -> 1 (wordSnap dikosongkan)');
}
console.log('sisa berkas:', JSON.stringify(fs.existsSync(DIR) ? fs.readdirSync(DIR) : []));
