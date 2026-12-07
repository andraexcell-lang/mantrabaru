import fs from 'node:fs';
const F = 'src/components/DashShell.jsx';
let s = fs.readFileSync(F, 'utf8');
const asli = s.length;

const AWAL = '// Sebagian nama lucide BELUM ada di Ikon.jsx';
const a = s.indexOf(AWAL);
if (a < 0) throw new Error('penanda awal tidak ditemukan');
const AKHIR = 'return <Ikon nama={nama} className={className} />;\n}\n';
const b = s.indexOf(AKHIR, a);
if (b < 0) throw new Error('penanda akhir tidak ditemukan');
const akhirSpan = b + AKHIR.length;

const baru = `// Semua ikon lucide (termasuk house, award, telescope, clipboard-list, wallet,\n// credit-card, settings, sun, moon, log-out, panel-left-close) kini tinggal di\n// src/components/Ikon.jsx — tidak ada lagi salinan svg inline di sini.\n`;

s = s.slice(0, a) + baru + s.slice(akhirSpan);
fs.writeFileSync(F, s);
console.log('hapus blok IKON_SVG/IkonLaci:', asli - s.length, 'byte dibuang');

// Ganti semua pemakaian komponen IkonLaci -> Ikon.
const s2 = fs.readFileSync(F, 'utf8');
const jml = (s2.match(/IkonLaci/g) || []).length;
const s3 = s2.replace(/IkonLaci/g, 'Ikon');
fs.writeFileSync(F, s3);
console.log('IkonLaci -> Ikon:', jml, 'kemunculan');
console.log('sisa IkonLaci:', (s3.match(/IkonLaci/g) || []).length, '| sisa IKON_SVG:', (s3.match(/IKON_SVG/g) || []).length);
