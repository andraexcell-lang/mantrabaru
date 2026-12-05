// Harga & paket — direplikasi dari GET /api/harga-paket mantrariset.com
export const PAKET = {
  mahasiswa_bulanan: {
    id: 'mahasiswa_bulanan', nama: 'Mahasiswa', durasi: '1 Bulan', bulan: 1,
    harga: 109000, hargaCoret: 149000, kredit: 100, bonus: 10, tier: 'mahasiswa',
    fitur: ['Semua fitur Skripsi S1', 'Referensi jurnal SINTA', 'Parafrase & cek sitasi', 'Ekspor Word & PPT'],
  },
  mahasiswa_3bulan: {
    id: 'mahasiswa_3bulan', nama: 'Mahasiswa', durasi: '3 Bulan', bulan: 3,
    harga: 299000, hargaCoret: 447000, kredit: 300, bonus: 65, tier: 'mahasiswa',
    fitur: ['Semua fitur Skripsi S1', 'Prioritas antrean generate', 'Simulasi sidang 15 menit'],
  },
  mahasiswa_semester: {
    id: 'mahasiswa_semester', nama: 'Mahasiswa', durasi: '1 Semester (6 Bulan)', bulan: 6,
    harga: 599000, hargaCoret: 894000, kredit: 600, bonus: 150, tier: 'mahasiswa',
    fitur: ['Semua fitur Skripsi S1', 'Template kampus', 'Bimbingan AI tanpa batas sesi'],
  },
  mahasiswa_tahunan: {
    id: 'mahasiswa_tahunan', nama: 'Mahasiswa', durasi: '1 Tahun', bulan: 12,
    harga: 999000, hargaCoret: 1788000, kredit: 1200, bonus: 300, tier: 'mahasiswa',
    fitur: ['Semua fitur Skripsi S1', 'Harga per kredit termurah', 'Akses fitur baru lebih awal'],
  },
  profesor_bulanan: {
    id: 'profesor_bulanan', nama: 'Profesor', durasi: '1 Bulan', bulan: 1,
    harga: 159000, hargaCoret: 219000, kredit: 150, bonus: 10, tier: 'profesor',
    fitur: ['Semua fitur Mahasiswa', 'Tesis & Disertasi S2–S3', 'Artikel SINTA & Scopus', 'SLR/PRISMA'],
  },
  profesor_3bulan: {
    id: 'profesor_3bulan', nama: 'Profesor', durasi: '3 Bulan', bulan: 3,
    harga: 450000, hargaCoret: 657000, kredit: 450, bonus: 75, tier: 'profesor',
    fitur: ['Semua fitur Mahasiswa', 'Tesis, Disertasi, Artikel', 'Analisis data lanjutan'],
  },
  profesor_semester: {
    id: 'profesor_semester', nama: 'Profesor', durasi: '1 Semester (6 Bulan)', bulan: 6,
    harga: 900000, hargaCoret: 1314000, kredit: 900, bonus: 200, tier: 'profesor',
    fitur: ['Semua fitur Mahasiswa', 'Multi-proyek penelitian', 'Pedoman kampus tanpa batas'],
  },
  profesor_tahunan: {
    id: 'profesor_tahunan', nama: 'Profesor', durasi: '1 Tahun', bulan: 12,
    harga: 1800000, hargaCoret: 2628000, kredit: 3000, bonus: 500, tier: 'profesor',
    fitur: ['Semua fitur Mahasiswa', 'Kuota artikel Scopus', 'Dukungan prioritas'],
  },
  university_20: {
    id: 'university_20', nama: 'University', durasi: '20 Akun · 1 Tahun', bulan: 12, akun: 20,
    harga: 12000000, hargaCoret: 15000000, kredit: 40000, bonus: 4000, tier: 'university',
    fitur: ['20 akun mahasiswa/dosen', 'Dashboard admin institusi', 'Laporan pemakaian', 'Invoice & PPN'],
  },
  university_50: {
    id: 'university_50', nama: 'University', durasi: '50 Akun · 1 Tahun', bulan: 12, akun: 50,
    harga: 27000000, hargaCoret: 35000000, kredit: 100000, bonus: 12000, tier: 'university',
    fitur: ['50 akun mahasiswa/dosen', 'Dashboard admin institusi', 'Laporan pemakaian', 'Invoice & PPN'],
  },
  university_100: {
    id: 'university_100', nama: 'University', durasi: '100 Akun · 1 Tahun', bulan: 12, akun: 100,
    harga: 48000000, hargaCoret: 65000000, kredit: 220000, bonus: 30000, tier: 'university',
    fitur: ['100 akun mahasiswa/dosen', 'Dashboard admin institusi', 'Laporan pemakaian', 'Invoice & PPN'],
  },
};

export const TOPUP = [
  { id: 'topup_kecil', nama: 'Top-up 50 kredit + 15 hari', harga: 29000, kredit: 50, hari: 15 },
  { id: 'perpanjang', nama: 'Perpanjang masa aktif 30 hari', harga: 15000, kredit: 0, hari: 30, maks: 6 },
];

// Paket promo seperti di halaman /coba/proyek/[id] live
export const PAKET_MAHASISWA_PROMO = {
  id: 'mahasiswa_promo', nama: 'Paket Mahasiswa', harga: 92650,
  kredit: 110, hari: 45, metode: 'QRIS',
  benefit: [
    'Tulis penuh Bab I–V (Bab I–IV 6 kredit/bab, Bab V 2 kredit)',
    'Referensi jurnal nyata + pemeriksaan kutipan',
    'Unduh Word, ekspor PPT, dan mode Word',
  ],
};

// Tarif live mantrariset.com — kredit dipotong SEKALI PER BAB
export const BIAYA_KREDIT = {
  bab_isi: 6,        // Bab I–IV · 6 kredit per bab
  bab_penutup: 2,    // Bab V Penutup
  lampiran: 1,       // Lampiran
  pedoman: 2,        // Pedoman kampus (sekali per proyek)
  tulis_ulang_bab: 1, // Tulis ulang bab (riwayat lama)
  pertanyaan_sidang: 2, // Pertanyaan Sidang
  artikel_jurnal: 13,
  turnitin: 45, parafrase: 0, brainstorming: 1, ppt: 8,
  sidang_15: 15, sidang_30: 25, transkripsi_10menit: 1,
  spss: 3, smartpls: 5, eviews: 3, kualitatif_3informan: 1, dokumen_3segmen: 1, visual_video: 4,
  ebook: 0, kelayakan: 0,
};

// Bab I–V = 6+6+6+6+2 = 26, + Lampiran 1 = 27 kredit (persis seperti live)
export const SKEMA_KREDIT_BAB = [
  { bab: 'BAB I', kredit: 6, sub: 7, ket: 'Pendahuluan' },
  { bab: 'BAB II', kredit: 6, sub: 5, ket: 'Tinjauan Pustaka' },
  { bab: 'BAB III', kredit: 6, sub: 5, ket: 'Metodologi' },
  { bab: 'BAB IV', kredit: 6, sub: 5, ket: 'Hasil Penelitian dan Pembahasan' },
  { bab: 'BAB V', kredit: 2, sub: 3, ket: 'Penutup' },
  { bab: 'Lampiran', kredit: 1, sub: 0, ket: 'Kisi-kisi, kuesioner, dokumentasi' },
];