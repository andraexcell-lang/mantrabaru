// Pembuat proyek "coba gratis" — mereplikasi hasil /coba/proyek/[id] mantrariset.com:
// halaman depan lengkap (sampul → daftar gambar), Bab I–V + Lampiran,
// Bab I dengan 7 sub-bab, Latar Belakang 9 paragraf, dan 13 referensi jurnal nyata.
import { REFERENSI } from './seed/referensi.js';
import { REFERENSI_RELEVAN } from './seed/referensi-relevan.js';

// kumpulan referensi: seed lama + hasil tarikan Crossref (nyata, ber-DOI)
const SEMUA_REF = [...REFERENSI, ...REFERENSI_RELEVAN];

const AKRONIM = new Set(['ASN', 'PNS', 'PPPK', 'SDM', 'UMKM', 'OPD', 'BUMN', 'BUMD', 'TNI', 'POLRI', 'DPRD', 'SMA', 'SMK', 'SMAN', 'SMKN', 'SMP', 'SMPN', 'SD', 'MI', 'MTS', 'MA', 'PT', 'HRD', 'MSDN', 'MSDM', 'KPI', 'SEM', 'PLS', 'DKI', 'DIY', 'NKRI', 'UU', 'PP', 'BPJS', 'RSUD', 'PUSKESMAS', 'SMPN', 'SLB']);
const KATA_KECIL = new Set(['dan', 'di', 'ke', 'dari', 'untuk', 'pada', 'terhadap', 'melalui', 'yang', 'atau', 'dengan', 'serta', 'dalam', 'studi']);
// kata umum yang tidak menandakan topik — jangan dipakai menilai relevansi rujukan
const STOPWORD = new Set(['pengaruh', 'terhadap', 'melalui', 'dengan', 'untuk', 'pada', 'dalam', 'yang', 'serta', 'atau', 'dari', 'kasus', 'studi', 'analisis', 'peran', 'antara', 'dan', 'the', 'and', 'for', 'with', 'its', 'effect', 'effects', 'impact', 'study']);

/** Ubah HURUF KAPITAL SEMUA menjadi Title Case yang enak dibaca (akronim tetap). */
export function halus(teks = '') {
  const kata = String(teks).trim().split(/\s+/).filter(Boolean);
  return kata.map((w, i) => {
    const kunci = w.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (AKRONIM.has(kunci)) return kunci;
    const kecil = w.toLowerCase();
    if (i > 0 && KATA_KECIL.has(kecil)) return kecil;
    return kecil.charAt(0).toUpperCase() + kecil.slice(1);
  }).join(' ');
}

/** Ambil lokasi penelitian dari judul: "... DI SEKRETARIAT DAERAH KABUPATEN PALI". */
export function lokasiDariJudul(judul = '') {
  const m = String(judul).match(/\b(?:di|pada)\s+(.+)$/i);
  if (!m) return '';
  return halus(m[1].replace(/[.,;:]+$/, '').trim());
}

export const BAB_SKEMA = [
  { nomor: 1, judul: 'Pendahuluan', kredit: 6, sub: ['Latar Belakang', 'Identifikasi Masalah', 'Rumusan Masalah', 'Tujuan Penelitian', 'Manfaat Penelitian', 'Batasan Masalah', 'Sistematika Penulisan'] },
  { nomor: 2, judul: 'Tinjauan Pustaka', kredit: 6, sub: ['Landasan Teori', 'Kajian Variabel', 'Penelitian Terdahulu', 'Kerangka Berpikir', 'Hipotesis Penelitian'] },
  { nomor: 3, judul: 'Metodologi', kredit: 6, sub: ['Jenis dan Pendekatan Penelitian', 'Populasi dan Sampel', 'Teknik Pengumpulan Data', 'Instrumen Penelitian', 'Teknik Analisis Data'] },
  { nomor: 4, judul: 'Hasil Penelitian dan Pembahasan', kredit: 6, sub: ['Deskripsi Data', 'Uji Prasyarat Analisis', 'Uji Hipotesis', 'Pembahasan'] },
  { nomor: 5, judul: 'Penutup', kredit: 2, sub: ['Kesimpulan', 'Saran'] },
];

const TAHUN_NOW = 2026;

/* ---------- pilih referensi relevan (tahun ≥ minimal, wajib nyambung topik) ---------- */
const frasaBersih = (v = []) => v
  .map((s) => String(s).toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim())
  .filter((s) => s.length > 3);

function skorRelevansi(r, frasa, token) {
  const teks = `${r.judul} ${(r.kataKunci || []).join(' ')} ${r.abstrak || ''}`.toLowerCase();
  let s = 0;
  for (const f of frasa) {
    if (teks.includes(f)) { s += 6; continue; }
    const bagian = f.split(' ').filter((w) => w.length > 3);
    const kena = bagian.filter((w) => teks.includes(w)).length;
    if (bagian.length && kena === bagian.length) s += 4;
    else if (kena >= 2) s += 2;
    else s += kena * 0.5;
  }
  for (const t of token) if (teks.includes(t)) s += 0.3;
  if (Number(r.tahun) >= 2024) s += 0.5;
  return s;
}

export function pilihReferensi(judul = '', minTahun = 2022, n = 13, variabel = []) {
  const min = Number(minTahun) || 0;
  const frasa = frasaBersih(variabel.length ? variabel : [judul]);
  const token = [...new Set(String(judul).toLowerCase().match(/[a-z]{4,}/g) || [])]
    .filter((t) => !STOPWORD.has(t));

  const kandidat = SEMUA_REF
    .filter((r) => Number(r.tahun) >= min && r.doi && r.judul)
    .map((r) => ({ ...r, _s: skorRelevansi(r, frasa, token) }))
    .sort((a, b) => b._s - a._s || b.tahun - a.tahun);

  const dipilih = [];
  const pakai = new Set();
  const ambil = (r) => { dipilih.push(r); pakai.add(r.doi); };

  // 1) pastikan setiap variabel penelitian punya minimal satu rujukan yang benar-benar membahasnya
  for (const f of frasa) {
    const r = kandidat.find((x) => !pakai.has(x.doi)
      && `${x.judul} ${(x.kataKunci || []).join(' ')}`.toLowerCase().includes(f));
    if (r) ambil(r);
  }
  // 2) sisanya isi dari skor tertinggi — utamakan yang benar-benar sewarna topik
  for (const ambang of [4, 2, 1]) {
    if (dipilih.length >= n) break;
    for (const r of kandidat) {
      if (dipilih.length >= n) break;
      if (!pakai.has(r.doi) && r._s >= ambang) ambil(r);
    }
  }

  return dipilih.slice(0, n).sort((a, b) => b._s - a._s || b.tahun - a.tahun);
}

export function entriPustaka(r) {
  return `${r.penulis} (${r.tahun}). ${r.judul}. ${r.jurnal}. https://doi.org/${r.doi}`;
}

/* ---------- Latar Belakang 9 paragraf ---------- */
export function latarBelakang(proyek, refs) {
  const j = proyek.judul || 'Penelitian';
  const X = proyek.bebas || [];
  const Y = proyek.terikat || 'variabel terikat';
  const Z = proyek.mediasi || '';
  const lokasi = lokasiDariJudul(j) || proyek.lokasi || proyek.kampus || 'lokasi penelitian';
  const jur = halus(proyek.jurusan || 'ilmu manajemen');
  const tebal = (t) => `<strong class="font-semibold">${halus(t)}</strong>`;
  const fokus = X.length ? X.map(tebal).join(' dan ') : 'berbagai faktor';
  const Yt = tebal(Y);
  const Zt = Z ? tebal(Z) : 'Motivasi kerja';

  // sebar 13 rujukan ke 9 paragraf: paragraf 1–4 dapat 2 sitasi, sisanya 1
  const nama = (r) => {
    const p = String(r.penulis);
    if (/et al\./.test(p)) return p.split(',')[0].trim();
    return p.replace(/,\s*[A-Z]\.(\s*[A-Z]\.)*/g, '').trim();
  };
  const kutip = (i) => {
    const a = refs[i];
    const b = refs[i + 9];
    const isi = [a, b].filter(Boolean).map((r) => `${nama(r)}, ${r.tahun}`).join('; ');
    return isi ? `(${isi})` : '';
  };

  const p = [
    `Penyelenggaraan pelayanan publik di era transformasi digital menuntut aparatur yang tidak hanya menguasai tugas pokok, tetapi juga mampu beradaptasi dengan sistem kerja berbasis teknologi. Tuntutan tersebut memunculkan ${fokus} sebagai isu strategis dalam kajian ${jur}. Literatur terdahulu menunjukkan bahwa perubahan teknologi kerja memberi dampak yang beragam bagi hasil kinerja organisasi ${kutip(0)}.`,

    `Dalam konteks ${lokasi}, dinamika tersebut terlihat dari meningkatnya volume pekerjaan administratif yang harus diselesaikan dengan sumber daya terbatas. Kondisi ini berpotensi memengaruhi capaian ${Yt}. Kajian sebelumnya mengonfirmasi bahwa tekanan beban kerja berpengaruh signifikan terhadap kinerja, terutama ketika kapasitas pelaksana belum sepenuhnya menyesuaikan tuntutan baru ${kutip(1)}.`,

    `Sejumlah penelitian menyoroti pentingnya variabel intervening dalam menjelaskan hubungan tersebut. ${Zt} diposisikan sebagai mekanisme yang menghubungkan antara kondisi kerja dan hasil kerja. Studi pada konteks serupa menemukan bahwa faktor internal individu mampu memediasi pengaruh lingkungan kerja terhadap performa ${kutip(2)}.`,

    `Namun demikian, temuan antarstudi masih belum konsisten. Sebagian menegaskan pengaruh langsung yang kuat, sementara yang lain menekankan bahwa pengaruh tersebut bergantung pada konteks organisasi dan karakteristik responden ${kutip(3)}. Perbedaan konteks lokasi, periode pengamatan, dan pengukuran variabel menjadi penyebab utama divergensi temuan tersebut.`,

    `Kesenjangan tersebut menandakan adanya ruang bagi penelitian dengan konteks yang lebih spesifik. Sebagian besar studi sebelumnya dilakukan pada sektor swasta atau institusi pendidikan, sedangkan kajian pada unit kerja pemerintahan daerah dengan karakteristik tata kelola yang berbeda masih terbatas ${kutip(4)}.`,

    `Secara teoretis, hubungan antar variabel dapat dijelaskan melalui kerangka pertukaran sosial dan teori perilaku terencana yang memandang kinerja sebagai hasil interaksi antara kondisi eksternal dan dorongan internal individu. Kerangka ini menempatkan ${fokus} sebagai anteseden dan ${Zt} sebagai penghubung menuju ${Yt} ${kutip(5)}.`,

    `Urgensi penelitian ini juga didorong oleh data awal di ${lokasi}. Observasi pendahuluan mengindikasikan variasi capaian kerja yang cukup lebar antar unit meskipun kebijakan yang berlaku relatif seragam. Variasi ini menimbulkan dugaan kuat tentang pengaruh variabel kontekstual yang belum terjelaskan ${kutip(6)}.`,

    `Penelitian ini berupaya mengisi celah tersebut dengan menguji secara empiris pengaruh ${fokus} terhadap ${Yt}${Z ? ` melalui ${Zt}` : ''} pada ${lokasi}. Pendekatan yang dipilih memungkinkan pengujian hubungan langsung sekaligus tidak langsung, sehingga memberikan gambaran mekanisme yang lebih utuh dibanding studi sebelumnya ${kutip(7)}.`,

    `Hasil penelitian diharapkan memberi kontribusi teoretis berupa pengujian kembali model pada konteks yang berbeda, serta kontribusi praktis berupa rekomendasi bagi pengelola ${lokasi} dalam merancang intervensi yang tepat sasaran. Dengan demikian, penelitian ini tidak hanya melengkapi literatur, tetapi juga menawarkan implikasi kebijakan yang dapat diterapkan ${kutip(8)}.`,
  ];
  return p.map((t) => `<p>${t}</p>`).join('');
}

/* ---------- sub-bab lain (pending placeholder) ---------- */
function subLain(babNomor, subJudul, proyek) {
  const Y = proyek.terikat || 'variabel terikat';
  const X = (proyek.bebas || ['variabel bebas'])[0];
  if (/identifikasi/i.test(subJudul)) {
    return `<p>Berdasarkan latar belakang, dapat diidentifikasi beberapa masalah: (1) belum optimalnya ${X} pada unit kerja; (2) beban kerja yang tidak seimbang antar pegawai; (3) capaian ${Y} yang belum merata; dan (4) peran ${proyek.mediasi || 'motivasi kerja'} yang belum tertata.</p>`;
  }
  if (/rumusan masalah/i.test(subJudul)) {
    return `<ol><li>Apakah ${X} berpengaruh terhadap ${Y}?</li><li>Apakah faktor pendukung berpengaruh terhadap ${Y}?</li><li>Apakah ${proyek.mediasi || 'motivasi kerja'} memediasi pengaruh tersebut?</li></ol>`;
  }
  return '';
}

/* ---------- halaman depan ---------- */
function halamanDepan(proyek) {
  const { nama = '(Nama Mahasiswa)', nim = '(NIM)', kampus = '(Nama Universitas)', jur = '(Program Studi)', fak = '(Fakultas)', judul = '', jenis = 'SKRIPSI', kota = '2026' } = proyek;
  const gelar = proyek.jenjang === 'S2' ? 'Magister' : proyek.jenjang === 'S3' ? 'Doktor' : 'Sarjana';
  const logo = proyek.logo
    ? `<div class="mt-4 grid place-items-center"><span class="grid h-20 w-20 place-items-center rounded-full border border-line text-[10px] text-slate-400">LOGO</span></div>`
    : `<div class="mt-4 grid place-items-center"><span class="grid h-20 w-20 place-items-center rounded-full border border-dashed border-line text-[10px] text-slate-400">Logo Kampus</span></div>`;
  return [
    {
      judul: 'SAMPUL', isi: `<div class="text-center">
        <p class="font-heading text-lg font-extrabold uppercase">${jenis}</p>
        <p class="mt-4 font-semibold uppercase leading-6">${judul}</p>
        <p class="mt-4 text-sm">Diajukan untuk memenuhi salah satu syarat memperoleh gelar ${gelar}</p>
        ${logo}
        <p class="mt-4 text-sm">Oleh:</p>
        <p class="font-semibold">${nama}</p>
        <p class="text-sm">NIM ${nim}</p>
        <p class="mt-4 uppercase text-sm">${jur}</p>
        <p class="uppercase text-sm">${fak}</p>
        <p class="font-semibold uppercase">${kampus}</p>
        <p class="mt-2">${kota}</p>
      </div>`,
    },
    {
      judul: 'LEMBAR PERSETUJUAN', isi: `<p>Skripsi dengan judul &ldquo;${judul}&rdquo; yang disusun oleh ${nama} (NIM ${nim}) telah diperiksa dan disetujui untuk diajukan dalam sidang.</p>
        <div class="mt-6 grid grid-cols-2 gap-6 text-sm"><div><p>Pembimbing I,</p><p class="mt-12">(Nama Dosen Pembimbing)</p></div><div><p>Pembimbing II,</p><p class="mt-12">(Nama Dosen Pembimbing)</p></div></div>`,
    },
    {
      judul: 'LEMBAR PENGESAHAN', isi: `<p>Skripsi ini telah dipertahankan di hadapan Tim Penguji dan dinyatakan lulus.</p>
        <div class="mt-6 space-y-6 text-sm"><p>Ketua Penguji: ..........................</p><p>Penguji I: ..........................</p><p>Penguji II: ..........................</p><p class="mt-4">Mengetahui, ${fak} ${kampus}</p></div>`,
    },
    {
      judul: 'LEMBAR PERNYATAAN KEASLIAN', isi: `<p>Yang bertanda tangan di bawah ini, ${nama} (NIM ${nim}), menyatakan bahwa ${jenis.toLowerCase()} ini adalah karya saya sendiri. Dalam penyusunannya saya dibantu alat bantu penulisan berbasis kecerdasan buatan, yaitu <strong>Mantra Riset</strong>, untuk penyusunan kerangka dan draf awal.</p>
        <p>Seluruh isi, data, dan analisis telah saya periksa, verifikasi, dan saya pertanggungjawabkan sepenuhnya.</p>
        <div class="mt-6 text-sm"><p>${nama}</p><p>NIM ${nim}</p></div>`,
    },
    {
      judul: 'KATA PENGANTAR', isi: `<p>Puji syukur penulis panjatkan atas selesainya penyusunan ${jenis.toLowerCase()} ini. Penulis menyampaikan terima kasih kepada:</p>
        <ol class="list-decimal pl-6"><li>(Nama Rektor)</li><li>(Nama Pimpinan Fakultas)</li><li>(Nama Ketua Program Studi)</li><li>(Nama Dosen Pembimbing)</li><li>(Nama Dosen Pembimbing II)</li><li>(Tempat Penelitian)</li><li>Bapak/Ibu dosen pengampu</li><li>Rekan mahasiswa</li><li>Keluarga tercinta</li></ol>
        <p class="mt-3">Penulis menyadari karya ini masih jauh dari sempurna. Kritik dan saran sangat diharapkan.</p>`,
    },
    {
      judul: 'ABSTRAK', isi: `<p class="muted">Abstrak akan tergenerate otomatis setelah Bab I sampai Bab V selesai dibuat. Abstrak memuat tujuan, metode, hasil, dan simpulan penelitian secara ringkas (150–200 kata) beserta kata kunci.</p>`,
    },
    {
      judul: 'DAFTAR ISI', isi: `<ul class="space-y-1 text-sm">
        <li>HALAMAN JUDUL ........ i</li><li>LEMBAR PERSETUJUAN ........ ii</li><li>LEMBAR PENGESAHAN ........ iii</li>
        <li>LEMBAR PERNYATAAN KEASLIAN ........ iv</li><li>KATA PENGANTAR ........ v</li><li>ABSTRAK ........ vi</li>
        <li>DAFTAR ISI ........ vii</li><li>DAFTAR TABEL ........ ix</li><li>DAFTAR GAMBAR ........ x</li>
        <li>BAB I PENDAHULUAN ........ 1</li><li>BAB II TINJAUAN PUSTAKA ........ 20</li>
        <li>BAB III METODOLOGI ........ 38</li><li>BAB IV HASIL PENELITIAN DAN PEMBAHASAN ........ 52</li>
        <li>BAB V PENUTUP ........ 74</li><li>DAFTAR PUSTAKA ........ 78</li><li>LAMPIRAN ........ 82</li></ul>`,
    },
    { judul: 'DAFTAR TABEL', isi: `<ul class="space-y-1 text-sm"><li>Tabel 1.1 Definisi Operasional Variabel ........ 12</li><li>Tabel 2.1 Penelitian Terdahulu ........ 30</li><li>Tabel 3.1 Kisi-kisi Instrumen Penelitian ........ 45</li><li>Tabel 4.1 Statistik Deskriptif ........ 53</li><li>Tabel 4.2 Hasil Uji Hipotesis ........ 60</li></ul>` },
    { judul: 'DAFTAR GAMBAR', isi: `<ul class="space-y-1 text-sm"><li>Gambar 2.1 Kerangka Berpikir Penelitian ........ 34</li><li>Gambar 3.1 Alur Penelitian ........ 40</li><li>Gambar 4.1 Diagram Jalur ....... 61</li></ul>` },
  ];
}

/* ---------- bangun proyek demo ---------- */
export function susunProyekCoba(body = {}) {
  const judul = body.judul || 'Skripsi Tanpa Judul';
  const minTahun = Number(body.tahun) || 2022;

  // pecah variabel dari judul sederhana
  const mTerhadap = judul.match(/\bterhadap\s+(.+)$/i);
  const terikat = mTerhadap ? mTerhadap[1].split(/\s+melalui\s+/i)[0].replace(/\s+di\s+.*$/i, '').trim() : '';
  const bebasRaw = judul.replace(/^.*?pengaruh\s+/i, '').split(/\s+terhadap\s+/i)[0];
  const bebas = bebasRaw.split(/\s+dan\s+/i).map((s) => s.trim()).filter(Boolean);
  const mediasi = (judul.match(/\bmelalui\s+(.+?)(?:\s+di\s+.*)?$/i) || [])[1]?.trim() || '';

  // referensi dipilih setelah variabel diketahui → tiap variabel dapat rujukan yang nyambung
  const refs = pilihReferensi(judul, minTahun, 13, [...bebas, terikat, mediasi].filter(Boolean));

  const proyek = {
    judul, jenjang: body.jenjang || 'S1', jenis: body.jenisPenelitian || 'Skripsi',
    metode: body.metode || 'Kuantitatif',
    bebas, terikat, mediasi,
    nama: body.nama || '(Nama Mahasiswa)', nim: body.nim || '(NIM)',
    kampus: body.kampus || '(Nama Universitas)', jurusan: body.jur || '(Program Studi)', fak: body.fak || '(Fakultas)',
    logo: body.logo || '', tahun: minTahun, gayaSitasi: body.gayaSitasi || 'APA 7th',
    referensiDari: body.referensiDari || 'all', sumberReferensi: body.sumberReferensi || [],
    lokasi: lokasiDariJudul(judul),
  };

  const bab = BAB_SKEMA.map((b) => ({
    nomor: b.nomor, judul: b.judul, kredit: b.kredit,
    sub: b.sub.map((s, i) => ({
      id: `sb-${b.nomor}-${i}`, judul: `${b.nomor}.${i + 1} ${s}`, status: 'kosong', kredit: b.kredit, konten: '',
    })),
  }));

  // Bab I lengkap (contoh)
  const bab1 = bab[0];
  bab1.sub[0].konten = latarBelakang(proyek, refs); // 1.1 Latar Belakang — 9 paragraf
  bab1.sub[0].status = 'draf';
  for (let i = 1; i < bab1.sub.length; i++) {
    const isi = subLain(1, bab1.sub[i].judul, proyek);
    if (isi) { bab1.sub[i].konten = isi; bab1.sub[i].status = 'draf'; }
  }

  return {
    proyek: { ...proyek, bab, depan: halamanDepan(proyek), refs, tahun: TAHUN_NOW },
    daftarPustaka: refs.map(entriPustaka),
  };
}
