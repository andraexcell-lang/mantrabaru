// Struktur proyek awal (3 proyek akun demo) + percakapan, pedoman, riwayat
const P = (judul, isi) => `<p>${judul}</p>${isi ? `<p>${isi}</p>` : ''}`;

function sub(judul, status, kredit, isi) {
  return { id: 'sb-' + Math.random().toString(36).slice(2, 9), judul, status, kredit, konten: isi || '' };
}

function bab(nomor, judul, subs) {
  return { id: 'bab-' + nomor, nomor, judul, sub: subs };
}

export const PROYEK_AWAL = [
  {
    id: '09dbb143-751e-4d62-a514-618c1f349816',
    userId: 'u-dedi',
    judul: 'Pengaruh Literasi Digital dan Beban Kerja terhadap Kinerja Guru SMK di Kabupaten Sleman',
    jenjang: 'S1', jenis: 'Skripsi', metode: 'Kuantitatif eksplanatori',
    variabel: 'Literasi Digital (X1), Beban Kerja (X2), Kinerja Guru (Y)',
    tahap: 'penuh', progres: 62, kreditTerpakai: 21,
    kampus: 'Universitas Terbuka', jurusan: 'Manajemen',
    dibuat: '2026-10-20T04:12:00.000Z', diperbarui: '2026-12-04T15:03:00.000Z',
    setelan: { penomoran: '1.1 / 1.1.1', barisStudi: 12, logoKampus: false, sitasi: 'APA 7', font: 'Times New Roman 12', spasi: 1.5, margin: '4-3-3-3 cm' },
    bab: [
      bab(1, 'Pendahuluan', [
        sub('1.1 Latar Belakang Masalah', 'diterima', 6, P('Perkembangan teknologi informasi telah mengubah cara guru bekerja, terutama sejak pembelajaran hybrid menjadi kebiasaan baru di sekolah menengah kejuruan. Literasi digital tidak lagi sekadar kemampuan mengoperasikan perangkat, melainkan kemampuan menyeleksi, mengevaluasi, dan mengintegrasikan informasi ke dalam pembelajaran.', 'Namun demikian, peningkatan tuntutan administrasi dan adaptasi kurikulum turut menambah beban kerja guru. Fenomena ini memunculkan pertanyaan apakah literasi digital yang tinggi mampu menyerap tekanan beban kerja, atau justru memperlebar kesenjangan kinerja antar guru.')),
        sub('1.2 Rumusan Masalah', 'diterima', 6, P('Berdasarkan latar belakang di atas, rumusan masalah penelitian ini adalah: (1) Apakah literasi digital berpengaruh terhadap kinerja guru SMK di Kabupaten Sleman? (2) Apakah beban kerja berpengaruh terhadap kinerja guru? (3) Apakah literasi digital dan beban kerja berpengaruh secara simultan terhadap kinerja guru?')),
        sub('1.3 Tujuan Penelitian', 'draf', 6, P('Penelitian ini bertujuan menganalisis pengaruh literasi digital dan beban kerja terhadap kinerja guru, baik secara parsial maupun simultan.')),
        sub('1.4 Manfaat Penelitian', 'kosong', 6, ''),
        sub('1.5 Batasan dan Definisi Operasional', 'kosong', 6, ''),
      ]),
      bab(2, 'Kajian Teori', [
        sub('2.1 Kinerja Guru', 'diterima', 6, P('Kinerja guru didefinisikan sebagai hasil kerja yang tampak dari perencanaan, pelaksanaan, dan evaluasi pembelajaran. Indikator yang digunakan meliputi kualitas pembelajaran, disiplin, dan kontribusi pada kegiatan sekolah.')),
        sub('2.2 Literasi Digital', 'diterima', 6, P('Literasi digital merujuk pada kemampuan teknis, kognitif, dan etis dalam memanfaatkan teknologi informasi. Indikatornya mencakup akses, pemahaman, kreasi, dan evaluasi informasi.')),
        sub('2.3 Beban Kerja', 'draf', 6, P('Beban kerja mencakup tuntutan tugas pokok, administrasi, dan tugas tambahan yang dibebankan kepada guru dalam satuan waktu tertentu.')),
        sub('2.4 Studi Terdahulu', 'kosong', 6, ''),
        sub('2.5 Kerangka Berpikir dan Hipotesis', 'kosong', 6, ''),
      ]),
      bab(3, 'Metode Penelitian', [
        sub('3.1 Desain Penelitian', 'diterima', 6, P('Penelitian menggunakan pendekatan kuantitatif eksplanatori dengan survei cross-sectional. Populasi adalah guru SMK di Kabupaten Sleman sebanyak 1.248 orang; sampel 294 responden diambil secara proportional random sampling menggunakan rumus Slovin pada taraf 5%.')),
        sub('3.2 Populasi dan Sampel', 'draf', 6, P('Teknik pengambilan sampel menggunakan proportional random sampling dengan rumus Slovin.')),
        sub('3.3 Instrumen dan Validitas', 'kosong', 6, ''),
        sub('3.4 Uji Reliabilitas', 'kosong', 6, ''),
        sub('3.5 Teknik Analisis Data', 'kosong', 6, ''),
      ]),
      bab(4, 'Hasil dan Pembahasan', [
        sub('4.1 Deskripsi Data', 'kosong', 6, ''),
        sub('4.2 Uji Prasyarat', 'kosong', 6, ''),
        sub('4.3 Uji Hipotesis', 'kosong', 6, ''),
        sub('4.4 Pembahasan', 'kosong', 6, ''),
        sub('4.5 Keterbatasan Penelitian', 'kosong', 6, ''),
      ]),
      bab(5, 'Penutup', [
        sub('5.1 Kesimpulan', 'kosong', 2, ''),
        sub('5.2 Implikasi', 'kosong', 2, ''),
        sub('5.3 Saran', 'kosong', 2, ''),
      ]),
    ],
  },
  {
    id: 'b4f2a7de-3c41-4f88-9a2e-71c0d5e83b12',
    userId: 'u-dedi',
    judul: 'Strategi Pemasaran Digital UMKM Kuliner Pasca Pandemi di Kota Yogyakarta',
    jenjang: 'S1', jenis: 'Skripsi', metode: 'Kualitatif deskriptif',
    variabel: 'Strategi pemasaran digital, UMKM kuliner',
    tahap: 'proposal', progres: 34, kreditTerpakai: 6,
    kampus: 'Universitas Terbuka', jurusan: 'Manajemen',
    dibuat: '2026-11-02T07:44:00.000Z', diperbarui: '2026-11-27T09:20:00.000Z',
    setelan: { penomoran: 'A. / 1. / a.', barisStudi: 8, logoKampus: false, sitasi: 'APA 7', font: 'Times New Roman 12', spasi: 1.5, margin: '4-3-3-3 cm' },
    bab: [
      bab(1, 'Pendahuluan', [
        sub('1.1 Latar Belakang', 'diterima', 6, P('Pandemi mengubah perilaku konsumen kuliner secara permanen. UMKM yang bertahan adalah yang mampu memindahkan interaksi ke kanal digital, namun kapasitas pelaku usaha sangat beragam.')),
        sub('1.2 Rumusan Masalah', 'kosong', 6, ''),
        sub('1.3 Tujuan', 'kosong', 6, ''),
        sub('1.4 Manfaat', 'kosong', 6, ''),
        sub('1.5 Batasan', 'kosong', 6, ''),
      ]),
      bab(2, 'Kajian Pustaka', [
        sub('2.1 Pemasaran Digital', 'kosong', 6, ''),
        sub('2.2 UMKM Kuliner', 'kosong', 6, ''),
        sub('2.3 Studi Terdahulu', 'kosong', 6, ''),
        sub('2.4 Kerangka Berpikir', 'kosong', 6, ''),
      ]),
      bab(3, 'Metode Penelitian', [
        sub('3.1 Jenis Penelitian', 'kosong', 6, ''),
        sub('3.2 Informan', 'kosong', 6, ''),
        sub('3.3 Teknik Pengumpulan Data', 'kosong', 6, ''),
        sub('3.4 Analisis Data', 'kosong', 6, ''),
      ]),
    ],
  },
  {
    id: 'c7a1b9f0-58d2-4e73-b1c4-9d2a6f0e5c33',
    userId: 'u-dedi',
    judul: 'Evaluasi Implementasi Kebijakan Kurikulum Merdeka pada Sekolah Menengah di DIY',
    jenjang: 'S2', jenis: 'Tesis', metode: 'Mixed methods (CIPP)',
    variabel: 'Context, Input, Process, Product',
    tahap: 'proposal', progres: 12, kreditTerpakai: 0,
    kampus: 'Universitas Negeri Yogyakarta', jurusan: 'Manajemen Pendidikan',
    dibuat: '2026-11-19T03:10:00.000Z', diperbarui: '2026-11-19T03:10:00.000Z',
    setelan: { penomoran: '1.1 / 1.1.1', barisStudi: 10, logoKampus: false, sitasi: 'APA 7', font: 'Times New Roman 12', spasi: 2, margin: '4-4-3-3 cm' },
    bab: [
      bab(1, 'Pendahuluan', [
        sub('1.1 Latar Belakang', 'kosong', 7, ''),
        sub('1.2 Fokus Penelitian', 'kosong', 7, ''),
        sub('1.3 Tujuan', 'kosong', 7, ''),
        sub('1.4 Manfaat', 'kosong', 7, ''),
      ]),
      bab(2, 'Kajian Teori', [
        sub('2.1 Kebijakan Pendidikan', 'kosong', 7, ''),
        sub('2.2 Kurikulum Merdeka', 'kosong', 7, ''),
        sub('2.3 Model Evaluasi CIPP', 'kosong', 7, ''),
      ]),
    ],
  },
];

export const PERCAKAPAN_AWAL = [
  {
    id: 'c1', userId: 'u-dedi', judul: 'Rumusan masalah Bab I', dibuat: '2026-11-28T04:11:00.000Z',
    pesan: [
      { role: 'user', teks: 'Bantu perbaiki rumusan masalah saya: apakah literasi digital dan beban kerja berpengaruh terhadap kinerja guru?' },
      { role: 'assistant', teks: 'Rumusan masalah yang lebih operasional:\n\n1. Apakah literasi digital (X1) berpengaruh signifikan terhadap kinerja guru (Y) SMK di Kabupaten Sleman?\n2. Apakah beban kerja (X2) berpengaruh signifikan terhadap kinerja guru (Y)?\n3. Apakah X1 dan X2 secara simultan berpengaruh signifikan terhadap Y?\n\nSertakan arah pengaruh yang diharapkan pada hipotesis agar analisis regresi Anda punya dasar teoretis.' },
    ],
  },
];

export const PEDOMAN_AWAL = [
  {
    id: 'pd1', userId: 'u-dedi', kampus: 'Universitas Terbuka', slug: 'universitas-terbuka',
    sumber: 'Panduan Karya Ilmiah UT 2024.pdf', ukuran: '2,4 MB', dibuat: '2026-10-20T04:20:00.000Z',
    format: { font: 'Times New Roman 12', spasi: 1.5, margin: '4-3-3-3 cm', sitasi: 'APA 7', penomoran: '1.1 / 1.1.1', halaman: 'angka kanan atas' },
    catatan: 'Abstrak 150–200 kata, daftar rujukan wajib 80% terbitan 10 tahun terakhir.',
  },
];

export const PPT_AWAL = [
  { id: 'ppt1', userId: 'u-dedi', proyekId: '09dbb143-751e-4d62-a514-618c1f349816', judul: 'Seminar Proposal — Literasi Digital & Beban Kerja', tema: 'Biru Pro', slide: 14, jenis: 'Seminar Proposal', dibuat: '2026-11-30T06:12:00.000Z', kredit: 6 },
];

export const CEK_AWAL = [
  { id: 'ck1', userId: 'u-dedi', nama: 'Bab1-3_Dedi.docx', ukuran: '1,8 MB', alat: 'Turnitin', status: 'selesai', skor: 14, dibuat: '2026-11-21T02:10:00.000Z', selesai: '2026-11-21T09:40:00.000Z', laporan: 'laporan-ck1.pdf' },
];