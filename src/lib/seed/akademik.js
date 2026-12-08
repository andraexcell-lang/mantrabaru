// Katalog akademik: jalur pembelajaran, ebook, penguji sidang, tema PPT, alat olah data
export const JALUR_PEMBELAJARAN = [
  {
    id: 's1', label: 'S1 — Skripsi', ikon: '🎓', jumlah: 79,
    deskripsi: 'Dari mencari judul sampai sidang. 79 materi terurut sesuai bab skripsi.',
    bab: [
      { nama: 'Bab I — Pendahuluan', materi: ['Memilih topik yang layak', 'Merumuskan latar belakang', 'Menulis rumusan masalah', 'Tujuan & manfaat penelitian', 'Batasan dan definisi operasional'] },
      { nama: 'Bab II — Kajian Teori', materi: ['Landasan teori & variabel', 'Studi terdahulu 3–5 tahun', 'Kerangka berpikir', 'Hipotesis penelitian', 'Sitasi APA 7'] },
      { nama: 'Bab III — Metode', materi: ['Desain penelitian', 'Populasi & sampel', 'Instrumen & validitas', 'Uji reliabilitas', 'Teknik analisis data'] },
      { nama: 'Bab IV — Hasil', materi: ['Deskripsi data', 'Uji prasyarat', 'Uji hipotesis', 'Pembahasan', 'Menjawab rumusan masalah'] },
      { nama: 'Bab V — Penutup', materi: ['Kesimpulan', 'Implikasi', 'Saran', 'Keterbatasan', 'Daftar pustaka'] },
    ],
  },
  {
    id: 's2', label: 'S2 — Tesis', ikon: '📘', jumlah: 32,
    deskripsi: 'Kedalaman analisis, kebaruan, dan publikasi untuk jenjang magister.',
    bab: [
      { nama: 'Kebaruan & Kontribusi', materi: ['Memetakan state of the art', 'Merumuskan novelty', 'Kontribusi teoretis'] },
      { nama: 'Metode Lanjutan', materi: ['Mixed methods', 'Analisis SEM-PLS', 'Studi kasus jamak'] },
      { nama: 'Publikasi', materi: ['Konversi tesis ke artikel', 'Memilih jurnal SINTA 2', 'Menjawab reviewer'] },
    ],
  },
  {
    id: 's3', label: 'S3 — Disertasi', ikon: '📕', jumlah: 34,
    deskripsi: 'Disertasi berbasis temuan baru, teori, dan uji publikasi internasional.',
    bab: [
      { nama: 'Filosofi Ilmu', materi: ['Ontologi & epistemologi', 'Paradigma penelitian', 'Posisi peneliti'] },
      { nama: 'Temuan Baru', materi: ['Membangun proposisi', 'Model teoretis baru', 'Uji model'] },
      { nama: 'Uji Publikasi', materi: ['Scopus Q1–Q2', 'Disertasi by publication', 'Etika publikasi'] },
    ],
  },
  {
    id: 'jurnal', label: 'Artikel Jurnal', ikon: '📄', jumlah: 29,
    deskripsi: 'IMRAD, SLR/PRISMA, hingga surat balasan reviewer.',
    bab: [
      { nama: 'Struktur IMRAD', materi: ['Abstract 150–250 kata', 'Introduction & gap', 'Methods reproducibility', 'Results & Discussion'] },
      { nama: 'SLR / PRISMA', materi: ['Protokol pencarian', 'Kriteria inklusi-eksklusi', 'Diagram PRISMA', 'Sintesis tematik'] },
      { nama: 'Submit', materi: ['Cover letter', 'Response to reviewers', 'Revisi minor/mayor'] },
    ],
  },
  {
    id: 'metode', label: 'Ragam Metode', ikon: '🧪', jumlah: 37,
    deskripsi: 'Kuantitatif, kualitatif, campuran, eksperimen, R&D, etnografi.',
    bab: [
      { nama: 'Kuantitatif', materi: ['Regresi', 'SEM', 'Eksperimen kuasi', 'Path analysis'] },
      { nama: 'Kualitatif', materi: ['Studi kasus', 'Fenomenologi', 'Etnografi', 'Grounded theory', 'Analisis tematik'] },
      { nama: 'Campuran & R&D', materi: ['Sequential explanatory', 'Concurrent triangulation', 'Model ADDIE', 'Model 4D'] },
    ],
  },
  {
    id: 'lain', label: 'Karya Ilmiah Lain', ikon: '📚', jumlah: 32,
    deskripsi: 'Karil UT, makalah, laporan magang, PKM, book chapter.',
    bab: [
      { nama: 'Karil UT', materi: ['Struktur MKWI4560', 'Format TNR 12 spasi 1,5', 'Abstrak 150–200 kata', 'Turnitin ≤ 30%'] },
      { nama: 'PKM & Lomba', materi: ['PKM 5 bidang', 'Proposal lomba', 'Poster ilmiah'] },
      { nama: 'Terbitan', materi: ['Book chapter', 'Prosiding', 'Monograf'] },
    ],
  },
];

export const EBOOK = [
  { id: 'ebook-1', judul: 'Panduan Lengkap Menyusun Skripsi S1', halaman: 184, ukuran: '4,2 MB', bab: 12, warna: '#2563EB' },
  { id: 'ebook-2', judul: 'Metodologi Penelitian Kuantitatif Praktis', halaman: 236, ukuran: '5,7 MB', bab: 14, warna: '#7C3AED' },
  { id: 'ebook-3', judul: 'Analisis Data dengan SPSS & SmartPLS', halaman: 198, ukuran: '6,1 MB', bab: 11, warna: '#0891B2' },
  { id: 'ebook-4', judul: 'Menulis Artikel Jurnal SINTA & Scopus', halaman: 152, ukuran: '3,4 MB', bab: 10, warna: '#059669' },
  { id: 'ebook-5', judul: 'Metode Kualitatif: Dari Koding ke Tema', halaman: 210, ukuran: '4,9 MB', bab: 13, warna: '#D97706' },
  { id: 'ebook-6', judul: 'Strategi Lulus Sidang & Revisi', halaman: 128, ukuran: '2,8 MB', bab: 8, warna: '#DC2626' },
];

export const PENGUJI = [
  { id: 'sarah', nama: 'Dr. Sarah Wijaya, M.Pd.', bidang: 'Metodologi Pendidikan', gaya: 'Ramah', warna: '#2563EB', inisial: 'SW', suara: 'perempuan-tenang' },
  { id: 'bima', nama: 'Dr. Bima Pratama, M.M.', bidang: 'Manajemen & Statistik', gaya: 'Kritis', warna: '#7C3AED', inisial: 'BP', suara: 'laki-tegas' },
  { id: 'surya', nama: 'Jenderal (Purn.) Surya Wibawa, M.Si.', bidang: 'Kebijakan Publik', gaya: 'Killer', warna: '#B91C1C', inisial: 'SW', suara: 'laki-berat' },
  { id: 'rendra', nama: 'Prof. Rendra Mahardika, M.A.', bidang: 'Kajian Budaya & Teori', gaya: 'Kritis', warna: '#0F766E', inisial: 'RM', suara: 'laki-tenang' },
];

export const GAYA_PENGUJI = [
  { id: 'ramah', label: 'Ramah', desc: 'Menguji dengan suportif, memberi kesempatan memperbaiki jawaban.' },
  { id: 'kritis', label: 'Kritis', desc: 'Menekan pada konsistensi metode, data, dan logika argumen.' },
  { id: 'killer', label: 'Killer', desc: 'Pertanyaan tajam dan berlapis, menguji kesiapan mental.' },
];

export const TEMA_PPT = [
  'Sempro Pro', 'Navy Emas', 'Biru Pro', 'Biru Langit', 'Indigo', 'Ungu Royal', 'Magenta', 'Pink Rose',
  'Merah', 'Maroon', 'Oranye Hangat', 'Kuning Emas', 'Coklat Kopi', 'Hijau Army', 'Hijau Daun',
  'Hijau Emerald', 'Teal Modern', 'Toska', 'Abu Slate', 'Hitam Emas', 'Warna sendiri',
];

export const OLAH_DATA_ALAT = [
  { id: 'transkripsi', nama: 'Transkripsi Audio/Video', kredit: 1, satuan: '10 menit', ikon: '🎙️', desc: 'Ubah rekaman wawancara menjadi transkrip rapi dengan penanda waktu.', input: 'file' },
  { id: 'spss', nama: 'Analisis SPSS', kredit: 3, satuan: 'analisis', ikon: '📊', desc: 'Uji deskriptif, prasyarat, regresi, ANOVA, dan interpretasi otomatis.', input: 'tabel' },
  { id: 'smartpls', nama: 'Analisis SmartPLS', kredit: 5, satuan: 'analisis', ikon: '🧮', desc: 'Outer model, inner model, bootstrapping, dan narasi hasil SEM-PLS.', input: 'tabel' },
  { id: 'eviews', nama: 'Analisis EViews', kredit: 3, satuan: 'analisis', ikon: '📈', desc: 'Time series: stasioneritas, kointegrasi, ECM, panel data.', input: 'tabel' },
  { id: 'kualitatif', nama: 'Analisis Kualitatif', kredit: 1, satuan: '3 informan (min. 2)', ikon: '🗣️', desc: 'Koding terbuka → aksial → tema. Verbatim asli dipertahankan.', input: 'teks' },
  { id: 'dokumen', nama: 'Analisis Dokumen', kredit: 1, satuan: '3 segmen (min. 2)', ikon: '📑', desc: 'Analisis isi PDF/DOCX per halaman dengan kutipan sumber.', input: 'file' },
  { id: 'visual', nama: 'Analisis Visual Video', kredit: 4, satuan: 'video', ikon: '🎬', desc: 'Adegan, ekspresi, dan narasi visual untuk data non-verbal.', input: 'file' },
];

export const LANGKAH_SIDANG = [
  'Nama panggilan',
  'Pilih karya (Proyek Studio / unggah)',
  'Jenis sidang (Seminar Proposal / Seminar Hasil)',
  'Bahasa (Indonesia / Inggris)',
  'Pilih penguji (4 karakter)',
  'Gaya penguji (Ramah / Kritis / Killer)',
  'Durasi (15 menit / 30 menit)',
];

export const SIDANG_KREDIT = { 15: 15, 30: 25 };

export const TURNITIN_INFO = {
  harga: 21900, kredit: 45, sla: '≤ 24 jam', maksMb: 50, simpanHari: 60,
  persenAman: 30,
  syarat: [
    'Format .docx, .doc, atau .pdf',
    'Ukuran maksimal 10 MB (otomatis dikompres sampai 50 MB)',
    'File .doc di atas 10 MB wajib disimpan ulang sebagai .docx',
    'Daftar pustaka & kutipan dapat dikecualikan dari penilaian',
    'Laporan disimpan 60 hari, lalu dihapus otomatis',
  ],
};

export const DRILLBIT_INFO = {
  nama: 'Drillbit', deskripsi: 'Pemeriksaan kemiripan alternatif selain Turnitin.',
  kredit: 45, sla: '≤ 24 jam', maksMb: 20, simpanHari: 30,
};

export const KARIL_UT = {
  kode: 'MKWI4560', sks: 3,
  struktur: ['Halaman Judul', 'Abstrak (150–200 kata)', 'Pendahuluan', 'Pembahasan', 'Simpulan', 'Daftar Rujukan'],
  format: ['Times New Roman 12', 'Spasi 1,5', 'Kertas A4', 'Margin 2,5 cm', '10–20 halaman'],
  syarat: ['Minimal 10 sumber', 'Turnitin ≤ 30%', 'Nilai minimal 75'],
};

export const KAMPUS = [
  'Universitas Indonesia', 'Universitas Gadjah Mada', 'Institut Teknologi Bandung', 'Universitas Airlangga',
  'Universitas Brawijaya', 'Universitas Diponegoro', 'Universitas Padjadjaran', 'Universitas Hasanuddin',
  'Universitas Andalas', 'Universitas Sumatera Utara', 'Universitas Negeri Yogyakarta', 'Universitas Negeri Malang',
  'Universitas Negeri Semarang', 'Universitas Negeri Surabaya', 'Universitas Pendidikan Indonesia',
  'Universitas Sebelas Maret', 'Universitas Udayana', 'Universitas Mataram', 'Universitas Riau',
  'Universitas Sriwijaya', 'Universitas Lampung', 'Universitas Jambi', 'Universitas Bengkulu',
  'Universitas Palangka Raya', 'Universitas Tanjungpura', 'Universitas Mulawarman', 'Universitas Sam Ratulangi',
  'Universitas Tadulako', 'Universitas Halu Oleo', 'Universitas Pattimura', 'Universitas Cenderawasih',
  'Universitas Nusa Cendana', 'Universitas Jenderal Soedirman', 'Universitas Tidar', 'Universitas Jember',
  'Universitas Trunojoyo', 'Universitas Sultan Ageng Tirtayasa', 'Universitas Riau Kepulauan',
  'Universitas Islam Negeri Sunan Kalijaga', 'Universitas Islam Negeri Syarif Hidayatullah',
  'Universitas Islam Negeri Maulana Malik Ibrahim', 'Universitas Islam Negeri Sunan Ampel',
  'Universitas Islam Negeri Walisongo', 'Universitas Islam Negeri Sultan Syarif Kasim',
  'Universitas Islam Indonesia', 'Universitas Muhammadiyah Yogyakarta', 'Universitas Muhammadiyah Malang',
  'Universitas Muhammadiyah Surakarta', 'Universitas Muhammadiyah Jakarta', 'Universitas Ahmad Dahlan',
  'Universitas Katolik Indonesia Atma Jaya', 'Universitas Katolik Parahyangan', 'Universitas Sanata Dharma',
  'Universitas Atma Jaya Yogyakarta', 'Universitas Kristen Satya Wacana', 'Universitas Pelita Harapan',
  'Universitas Bina Nusantara', 'Universitas Telkom', 'Universitas Multimedia Nusantara',
  'Universitas Prasetiya Mulya', 'Universitas Ciputra', 'Universitas Surabaya', 'Universitas Petra',
  'Universitas Trisakti', 'Universitas Mercu Buana', 'Universitas Esa Unggul', 'Universitas Gunadarma',
  'Universitas Bakrie', 'Universitas Pancasila', 'Universitas Tarumanagara', 'Universitas Kristen Maranatha',
  'Universitas Widyatama', 'Universitas Komputer Indonesia', 'Universitas Pasundan', 'Universitas Islam Bandung',
  'Institut Pertanian Bogor', 'Institut Teknologi Sepuluh Nopember', 'Institut Teknologi Nasional',
  'Institut Seni Indonesia Yogyakarta', 'Institut Seni Budaya Indonesia', 'Institut Teknologi Kalimantan',
  'Institut Teknologi Sumatera', 'Politeknik Elektronika Negeri Surabaya', 'Politeknik Negeri Jakarta',
  'Politeknik Negeri Bandung', 'Politeknik Negeri Semarang', 'Politeknik Negeri Malang',
  'Politeknik Negeri Bali', 'Politeknik Negeri Medan', 'Politeknik Negeri Sriwijaya',
  'Universitas Terbuka', 'Universitas Terbuka UPBJJ Jakarta', 'Universitas Terbuka UPBJJ Surabaya',
  'Universitas Terbuka UPBJJ Makassar', 'Universitas Terbuka UPBJJ Yogyakarta',
  'Universitas Islam Negeri Mataram', 'Universitas Islam Negeri Raden Fatah', 'Universitas Islam Negeri Raden Intan',
  'Universitas Islam Negeri Sultan Maulana Hasanuddin', 'Universitas Islam Negeri Alauddin',
  'Universitas Samudra', 'Universitas Malikussaleh', 'Universitas Serambi Mekkah', 'Universitas Syiah Kuala',
  'Universitas Teuku Umar', 'Universitas Bangka Belitung', 'Universitas PGRI Semarang',
  'Universitas PGRI Yogyakarta', 'Universitas Sarjanawiyata Tamansiswa', 'Universitas Hamzanwadi',
  'Universitas Nahdlatul Ulama Surabaya', 'Universitas Nahdlatul Ulama Sidoarjo',
  'Universitas Nahdlatul Wathan Mataram', 'Universitas Muhammadiyah Purwokerto',
  'Universitas Muhammadiyah Gresik', 'Universitas Muhammadiyah Sidoarjo', 'Universitas Muhammadiyah Ponorogo',
  'Universitas Islam Malang', 'Universitas Islam Negeri Kiai Haji Achmad Siddiq',
  'Universitas Jenderal Achmad Yani', 'Universitas Pertahanan', 'Universitas Paramadina',
  'Universitas Islam Internasional Indonesia', 'Universitas Siber Asia', 'Universitas Terbuka Korea',
  'STIE YKPN Yogyakarta', 'Sekolah Tinggi Teknologi Terpadu Nurul Fikri', 'Institut Bisnis Nusantara',
  'Institut Keuangan Perbankan dan Informatika Asia', 'Universitas Bina Darma', 'Universitas Muhammadiyah Palembang',
  'Universitas Indo Global Mandiri', 'Universitas Tridinanti', 'Universitas Katolik Musi Charitas',
  'Universitas Ratu Samban', 'Universitas Dehasen', 'Universitas Prof. Dr. Hazairin',
  'Universitas Islam Negeri Fatmawati Sukarno', 'Universitas Riau Kepulauan Batam',
  'Universitas Internasional Batam', 'Universitas Putera Batam', 'Universitas Global Batam',
  'Universitas Ibnu Sina', 'Universitas Maritim Raja Ali Haji', 'Universitas Tanjungpura Pontianak',
  'Universitas Muhammadiyah Pontianak', 'Universitas Widya Dharma Pontianak',
  'Universitas Palangka Raya Kampus Banjarmasin', 'Universitas Lambung Mangkurat',
  'Universitas Islam Negeri Antasari', 'Universitas Balikpapan', 'Universitas Mulawarman Samarinda',
  'Universitas Kutai Kartanegara', 'Universitas Borneo Tarakan', 'Universitas Kaltara',
  'Universitas Negeri Gorontalo', 'Universitas Ichsan Gorontalo', 'Universitas Negeri Manado',
  'Universitas Klabat', 'Universitas Kristen Indonesia Tomohon', 'Universitas Negeri Makassar',
  'Universitas Muslim Indonesia', 'Universitas Hasanuddin Makassar', 'Universitas Fajar',
  'Universitas Bosowa', 'Universitas Muhammadiyah Makassar', 'Universitas Negeri Papua',
  'Universitas Papua', 'Universitas Musamus', 'Universitas Sains dan Teknologi Jayapura',
  'Universitas Nusa Cendana Kupang', 'Universitas Katolik Widya Mandira', 'Universitas Muhammadiyah Kupang',
  'Universitas Flores', 'Universitas Nusa Nipa', 'Universitas Mahasaraswati Mataram',
  'Universitas Qamarul Huda', 'Universitas Hamzanwadi Selong', 'Universitas Pendidikan Mandalika',
];

export const KAMPUS_SLUG = KAMPUS.map((n, i) => ({
  slug: n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
  nama: n,
  kota: ['Jakarta', 'Yogyakarta', 'Bandung', 'Surabaya', 'Malang', 'Semarang', 'Makassar', 'Medan', 'Denpasar', 'Palembang'][i % 10],
  format: {
    font: i % 4 === 0 ? 'Times New Roman 12' : i % 4 === 1 ? 'Arial 11' : i % 4 === 2 ? 'Calibri 11' : 'Bookman Old Style 12',
    spasi: i % 3 === 0 ? 1.5 : 2,
    margin: i % 2 === 0 ? '4-3-3-3 cm' : '4-4-3-3 cm',
    sitasi: i % 5 === 0 ? 'APA 7' : i % 5 === 1 ? 'IEEE' : i % 5 === 2 ? 'MLA 9' : i % 5 === 3 ? 'Chicago' : 'Vancouver',
    penomoran: i % 3 === 0 ? '1.1 / 1.1.1' : i % 3 === 1 ? 'A. / 1. / a.' : 'Tanpa nomor',
  },
}));