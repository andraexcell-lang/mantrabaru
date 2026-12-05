// Uji coba alur gratis /coba/skripsi (tanpa login) memakai judul apa pun.
// Jalankan: node scripts/uji-coba-skripsi.mjs
//           node scripts/uji-coba-skripsi.mjs "JUDUL LAIN ..." 2022
const BASE = process.env.BASE || 'http://localhost:3000';
const argv = process.argv.slice(2);
const JUDUL = argv[0] || 'PENGARUH BUDAYA KERJA DIGITAL DAN BEBAN KERJA BERLEBIH TERHADAP KINERJA ASN MELALUI MOTIVASI KERJA DI SEKRETARIAT DAERAH KABUPATEN PALI';
const DARI = argv[1] || '2022';

const body = {
  judul: JUDUL,
  jenis: 'skripsi',
  jenjang: 'S1',
  metode: 'kuantitatif',
  nama: 'MUHAMMAD ARBI SYAPUTRA',
  nim: '255541040',
  kampus: 'Universitas Baturaja',
  jur: 'Administrasi Publik',
  fak: 'Fakultas Ilmu Sosial dan Ilmu Politik',
  sortirTahun: 'desc',
  referensiDari: DARI,
  bahasa: 'id',
  gayaSitasi: 'apa',
  sumberReferensi: 'semua',
  cfTurnstileResponse: 'simulasi-token',
};

const t0 = Date.now();
const r = await fetch(`${BASE}/api/coba/skripsi/create`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});
const j = await r.json();
console.log(`POST /api/coba/skripsi/create -> HTTP ${r.status} (${Date.now() - t0} ms)`);
console.log(JSON.stringify(j));
if (!j.ok) process.exit(1);

const p = await fetch(`${BASE}${j.redirect}`);
const html = await p.text();
console.log(`GET ${j.redirect} -> HTTP ${p.status} · ${html.length} bita\n`);

const teks = html
  .replace(/<script[\s\S]*?<\/script>/g, ' ')
  .replace(/<style[\s\S]*?<\/style>/g, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
  .replace(/\s+/g, ' ').trim();

const cek = ['MUHAMMAD ARBI SYAPUTRA', '255541040', 'KABUPATEN PALI', 'Latar Belakang',
  'DAFTAR PUSTAKA', 'Terkunci', 'Aktifkan', '92.650', 'Budaya Kerja Digital'];
let lulus = 0;
for (const c of cek) { const ok = teks.includes(c); lulus += ok ? 1 : 0; console.log(`${ok ? 'OK  ' : 'MISS'} ${c}`); }

const blok = html.match(/1\.1\s*Latar Belakang[\s\S]{0,60000}?1\.2/);
if (blok) {
  const isi = blok[0].replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  console.log(`\n1.1 Latar Belakang: ${(blok[0].match(/<p[\s>]/g) || []).length} paragraf · ${isi.split(/\s+/).length} kata`);
  console.log('--- AWAL ---\n' + isi.slice(0, 900));
  console.log('--- AKHIR ---\n' + isi.slice(-400));
}

const dois = [...new Set((html.match(/10\.\d{4,9}\/[^\s"'<\\)]+/g) || []))];
const tautan = (html.match(/\[buka\]/g) || []).length;
console.log(`\nDOI unik: ${dois.length} · tautan [buka]: ${tautan}`);
dois.forEach((d, i) => console.log(`  ${i + 1}. https://doi.org/${d}`));
const tahun = [...new Set(html.match(/\b(202[0-9])\b/g) || [])].sort();
console.log('Tahun di halaman:', tahun.join(', '));
console.log(`\nRingkasan: ${lulus}/${cek.length} penanda lulus · proyek ${j.id}`);