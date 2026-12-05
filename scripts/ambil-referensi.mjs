// Ambil referensi jurnal nyata dari Crossref (2022+) untuk topik manajemen SDM aparatur.
// Jalankan: node scripts/ambil-referensi.mjs
const QUERIES = [
  ['budaya kerja digital kinerja pegawai', 'budaya kerja digital, kinerja pegawai'],
  ['beban kerja berlebih kinerja pegawai', 'beban kerja, kinerja pegawai'],
  ['motivasi kerja kinerja ASN', 'motivasi kerja, kinerja ASN'],
  ['kinerja aparatur sipil negara pemerintah daerah', 'kinerja ASN, pemerintah daerah'],
  ['transformasi digital pelayanan publik pemerintah daerah', 'transformasi digital, pelayanan publik'],
  ['beban kerja dan motivasi kerja terhadap kinerja', 'beban kerja, motivasi kerja, kinerja'],
  ['mediasi motivasi kerja pengaruh beban kerja kinerja', 'motivasi kerja, mediasi, kinerja'],
  ['digital workplace culture employee performance', 'digital workplace, employee performance'],
  ['work overload employee performance mediating', 'work overload, employee performance, mediating'],
  ['employee engagement mediating work environment performance', 'engagement, mediating, performance'],
  ['komitmen organisasi mediasi kepuasan kerja kinerja', 'komitmen organisasi, kepuasan kerja, kinerja'],
  ['e-government kualitas pelayanan aparatur', 'e-government, kualitas pelayanan'],
  ['store atmosphere keputusan pembelian', 'store atmosphere, keputusan pembelian'],
  ['kualitas produk kepuasan konsumen minat beli', 'kualitas produk, kepuasan konsumen'],
  ['literasi digital hasil belajar siswa', 'literasi digital, hasil belajar'],
  ['kinerja guru motivasi kerja sekolah', 'kinerja guru, motivasi kerja'],
  ['kompensasi disiplin kerja kinerja karyawan', 'kompensasi, disiplin kerja'],
  ['kepemimpinan transformasional kinerja pegawai', 'kepemimpinan transformasional, kinerja'],
  ['stres kerja lingkungan kerja kinerja', 'stres kerja, lingkungan kerja'],
];

const MAIL = 'dedibusro5@gmail.com';
const out = new Map();

const rapikanNama = (a) => {
  if (!a) return '';
  const famRaw = String(a.family || a.name || '').trim();
  if (!famRaw) return '';
  const giv = String(a.given || '').trim();
  const inisial = (s) => s.split(/[\s.]+/).filter(Boolean).map((w) => w[0].toUpperCase() + '.').join(' ');
  const kata = famRaw.split(/\s+/).filter(Boolean);
  // Crossref sering menaruh nama lengkap di kolom 'family' → ambil kata terakhir sebagai nama keluarga
  if (!giv && kata.length > 1) {
    return `${kata[kata.length - 1].replace(/[.,]/g, '')}, ${inisial(kata.slice(0, -1).join(' '))}`;
  }
  return giv ? `${famRaw.replace(/[.,]$/, '')}, ${inisial(giv)}` : famRaw;
};

// Judul dari Crossref kerap HURUF KAPITAL SEMUA → ubah ke Title Case agar rapi di daftar pustaka
const KECIL = new Set(['dan', 'di', 'ke', 'dari', 'untuk', 'pada', 'terhadap', 'melalui', 'yang', 'atau', 'dengan', 'serta', 'dalam', 'the', 'of', 'and', 'for', 'in', 'on', 'a', 'an', 'to']);
const AKR = new Set(['ASN', 'PNS', 'PPPK', 'SDM', 'UMKM', 'OPD', 'BUMN', 'BUMD', 'TNI', 'POLRI', 'DPRD', 'SMA', 'SMK', 'PT', 'HRD', 'MSDM', 'KPI', 'SEM', 'PLS', 'DKI', 'DIY', 'RSUD', 'PUSKESMAS', 'UU', 'PP']);
const rapikanJudul = (t) => {
  const huruf = t.replace(/[^A-Za-z]/g, '');
  const kapital = t.replace(/[^A-Z]/g, '').length;
  if (!huruf.length || kapital / huruf.length < 0.75) return t;
  return t.split(/\s+/).map((w, i) => {
    const kunci = w.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (AKR.has(kunci)) return kunci;
    const kecil = w.toLowerCase();
    if (i > 0 && KECIL.has(kecil)) return kecil;
    return kecil.charAt(0).toUpperCase() + kecil.slice(1);
  }).join(' ');
};

const penulisRef = (list = []) => {
  const nama = list.map(rapikanNama).filter(Boolean);
  if (!nama.length) return null;
  if (nama.length === 1) return nama[0];
  if (nama.length === 2) return `${nama[0]} & ${nama[1]}`;
  return `${nama[0]} et al.`;
};

for (const [q, kk] of QUERIES) {
  const url = `https://api.crossref.org/works?query.bibliographic=${encodeURIComponent(q)}`
    + `&filter=from-pub-date:2022-01-01,type:journal-article&rows=25`
    + `&select=DOI,title,author,container-title,issued,abstract&mailto=${MAIL}`;
  try {
    const r = await fetch(url, { headers: { 'User-Agent': 'MantraRiset-Replika/1.0 (mailto:' + MAIL + ')' } });
    if (!r.ok) { console.log('GAGAL', q, r.status); continue; }
    const j = await r.json();
    let n = 0;
    for (const it of j.message.items || []) {
      const judul = (it.title || [])[0];
      const jurnal = (it['container-title'] || [])[0];
      const tahun = it.issued?.['date-parts']?.[0]?.[0];
      const penulis = penulisRef(it.author);
      if (!judul || !jurnal || !tahun || !penulis || !it.DOI) continue;
      if (judul.length < 20 || judul.length > 180) continue;
      if (out.has(it.DOI)) continue;
      out.set(it.DOI, {
        penulis,
        tahun,
        judul: rapikanJudul(judul.replace(/\s+/g, ' ').trim()),
        jurnal: jurnal.replace(/\s+/g, ' ').trim(),
        doi: it.DOI,
        kataKunci: [...new Set(kk.split(', ').concat(q.split(' ').filter((w) => w.length > 4)))],
        abstrak: (it.abstract || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 220),
      });
      n++;
    }
    console.log(`${q} -> ${n} baru (total ${out.size})`);
  } catch (e) {
    console.log('ERR', q, e.message);
  }
}

const arr = [...out.values()].filter((r) => r.tahun >= 2022 && r.tahun <= 2026);
arr.sort((a, b) => b.tahun - a.tahun);

const fs = await import('node:fs');
const isi = `// Seed referensi jurnal nyata (Crossref, 2022+) — dibuat otomatis oleh scripts/ambil-referensi.mjs
// Total ${arr.length} entri. Semua ber-DOI dan dapat dibuka di https://doi.org/<doi>
export const REFERENSI_RELEVAN = ${JSON.stringify(arr, null, 1)};
`;
fs.writeFileSync('src/lib/seed/referensi-relevan.js', isi);
console.log('\nDitulis src/lib/seed/referensi-relevan.js :', arr.length, 'referensi');
console.log('Contoh:'); arr.slice(0, 5).forEach((r) => console.log(' -', r.tahun, r.penulis, '—', r.judul.slice(0, 80)));