// Ringkas hasil uji klik: baca docs/uji-replika-edge/_hasil/*.json, cetak agregat + temuan penting.
import fs from 'node:fs';
import path from 'node:path';
const HDIR = path.resolve('docs/uji-replika-edge/_hasil');
const KAT = [
  ['pindah', /^pindah halaman/],
  ['dialog', /^membuka dialog/],
  ['popover', /^membuka menu\/popover/],
  ['toast', /^pesan \(toast\)/],
  ['dom', /^DOM berubah/],
  ['berat', /proses berat|tidak merespons/],
  ['dom-missing', /tidak ada di DOM/],
  ['kd-tertutup', /tidak bisa diklik/],
  ['disabled', /nonaktif \(disabled\)/],
  ['luar', /^tautan keluar/],
  ['lewat', /^DILEWATI/],
  ['diam', /^tidak ada perubahan/],
];
const berkas = fs.readdirSync(HDIR).filter((f) => f.endsWith('.json'));
const semua = berkas.map((f) => JSON.parse(fs.readFileSync(path.join(HDIR, f), 'utf8')));
let total = {};
console.log('rute | unik | diuji | pindah | dialog | popover | toast | dom | berat | hilang | tertutup | disabled | luar | lewat | diam');
for (const p of semua) {
  const c = {};
  for (const [, f] of p.baris) { for (const [k, re] of KAT) if (re.test(f)) { c[k] = (c[k] || 0) + 1; total[k] = (total[k] || 0) + 1; } }
  console.log([p.rute, p.jumlahUnik, p.diuji, ...KAT.map(([k]) => c[k] || 0)].join(' | '));
}
console.log('TOTAL | - | - | ' + KAT.map(([k]) => total[k] || 0).join(' | '));

console.log('\n=== TOMBOL YANG TIDAK BEREAKSI / PERLU PERHATIAN ===');
for (const p of semua) {
  const notes = p.baris.filter(([, f]) => /tidak ada di DOM|tidak bisa diklik|proses berat|tidak merespons|^tidak ada perubahan/.test(f));
  if (!notes.length) continue;
  console.log(`\n## ${p.rute} (${notes.length})`);
  for (const [t, f] of notes.slice(0, 14)) console.log(`  - ${t} :: ${f}`);
}

console.log('\n=== TOAST/PESAN (contoh fungsi) ===');
for (const p of semua) {
  const tt = [...new Set(p.baris.filter(([, f]) => /^pesan \(toast\)/.test(f)).map(([, f]) => f))];
  if (tt.length) console.log(`## ${p.rute}\n` + tt.slice(0, 8).map((s) => '  ' + s).join('\n'));
}
