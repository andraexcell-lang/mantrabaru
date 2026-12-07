// Buat docs/uji-replika-edge/RINGKASAN.md dari _hasil/*.json: per halaman -> tampilan + fungsi tombol + catatan.
import fs from 'node:fs';
import path from 'node:path';
const DIR = path.resolve('docs/uji-replika-edge');
const HDIR = path.join(DIR, '_hasil');
const urut = [...fs.readFileSync(path.join(DIR, 'README.md'), 'utf8').matchAll(/^\| `(\/dashboard[^`]+)` \|/gm)].map((m) => m[1].replace(/^\//, '').replace(/[^a-z0-9]+/gi, '-').replace(/-$/, '').toLowerCase());
const P = urut.map((r) => JSON.parse(fs.readFileSync(path.join(HDIR, r + '.json'), 'utf8')));

const kat = (f) => {
  if (/^pindah halaman/.test(f)) return 'pindah';
  if (/^membuka dialog/.test(f)) return 'dialog';
  if (/^membuka menu\/popover/.test(f)) return 'popover';
  if (/membuka menu\/dialog\/panel/.test(f)) return 'panel';
  if (/^pesan \(toast\)/.test(f)) return 'toast';
  if (/^DOM berubah/.test(f)) return 'dom';
  if (/ganti tema/.test(f)) return 'tema';
  if (/proses berat|tidak merespons/.test(f)) return 'berat';
  if (/tidak ada di DOM/.test(f)) return 'hilang';
  if (/tidak bisa diklik/.test(f)) return 'kondisional';
  if (/nonaktif \(disabled\)/.test(f)) return 'disabled';
  if (/^tautan keluar/.test(f)) return 'luar';
  if (/^DILEWATI/.test(f)) return 'lewat';
  return 'diam';
};

let g = {}, totalTombol = 0;
for (const p of P) for (const [, f] of p.baris) { const k = kat(f); g[k] = (g[k] || 0) + 1; }
for (const p of P) totalTombol += p.diuji;

const md = [];
md.push('# Ringkasan uji semua tombol — replika Mantra Riset (dijalankan di Microsoft Edge)', '');
md.push(`Total **${totalTombol} elemen** di **${P.length} halaman** dasbor member diuji satu per satu (login otomatis akun demo).`);
md.push('');
md.push('## Rekap keseluruhan');
md.push('');
md.push('| Hasil | Jumlah |');
md.push('|---|---|');
const label = { pindah: 'Pindah halaman / navigasi', dialog: 'Membuka dialog', popover: 'Membuka popover', panel: 'Membuka menu/dialog/panel (akun, laci asisten, dll.)', toast: 'Menampilkan pesan (toast)', dom: 'DOM/status berubah (chip aktif, isi form, dsb.)', tema: 'Ganti tema terang/gelap', berat: 'Memicu proses berat (AI/generasi >40 dtk)', hilang: 'UI kondisional (tidak ada di DOM saat diklik)', kondisional: 'Ada tapi tertutup/berubah state', disabled: 'Nonaktif (disabled)', luar: 'Tautan keluar (domain lain)', lewat: 'Dilewati sengaja (aksi berisiko)', diam: 'Tanpa perubahan terlihat' };
for (const k of ['pindah', 'dom', 'toast', 'popover', 'panel', 'dialog', 'tema', 'luar', 'berat', 'kondisional', 'hilang', 'diam', 'disabled', 'lewat']) md.push(`| ${label[k]} | ${g[k] || 0} |`);
md.push('');

md.push('## Per halaman');
md.push('');
for (const p of P) {
  const c = {};
  for (const [, f] of p.baris) { const k = kat(f); c[k] = (c[k] || 0) + 1; }
  md.push(`### \`${p.rute}\``);
  md.push('');
  md.push(`**Tampilan:** ${p.info.judul.length ? '« ' + p.info.judul.join(' · ') + ' »' : '(tanpa heading)'}`);
  md.push('');
  const utama = p.baris.filter(([, f]) => /^(membuka|pesan \(toast\)|ganti tema)/.test(f) || /^pindah halaman/.test(f) && !/^\/(dashboard\/member|login|register)$/.test(f.replace('pindah halaman → ', '')));
  const navKeluar = [...new Set(p.baris.filter(([, f]) => /^pindah halaman/.test(f)).map(([, f]) => f.replace('pindah halaman → ', '')))].filter((u) => u !== p.rute);
  if (utama.length) {
    md.push('| Tombol | Fungsi teramati |');
    md.push('|---|---|');
    for (const [t, f] of utama.slice(0, 30)) md.push(`| ${(t || '(tanpa label)').replace(/\|/g, '/')} | ${f.replace(/\|/g, '/')} |`);
    md.push('');
  }
  if (navKeluar.length) md.push(`- Tautan navigasi menuju: ${navKeluar.slice(0, 20).map((u) => '`' + u + '`').join(', ')}${navKeluar.length > 20 ? `, +${navKeluar.length - 20} lainnya` : ''}`);
  md.push(`- Statistik: ${['pindah', 'dom', 'toast', 'popover', 'panel', 'dialog', 'tema', 'luar', 'berat', 'kondisional', 'hilang', 'diam', 'disabled', 'lewat'].filter((k) => c[k]).map((k) => `${label[k]}: ${c[k]}`).join(' · ')}`);
  const perlu = p.baris.filter(([, f]) => /proses berat|tidak ada di DOM|tidak bisa diklik|^tidak ada perubahan/.test(f));
  if (perlu.length) {
    md.push(`- **Perlu diperhatikan (${perlu.length}):**`);
    for (const [t, f] of perlu.slice(0, 12)) md.push(`  - ${t} — _${f}_`);
  }
  md.push('');
}
fs.writeFileSync(path.join(DIR, 'RINGKASAN.md'), md.join('\n'));
console.log('RINGKASAN.md ditulis:', md.length, 'baris');
