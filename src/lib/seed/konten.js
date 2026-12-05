// Konten pemasaran, legal, dan panduan
export const FITUR = [
  { id: 'studio', ikon: '🏗️', judul: 'Studio Skripsi per Sub-bab', desc: 'Generate Bab I–V sub-bab demi sub-bab, status Draf AI vs Diterima, ekspor .docx rapi sesuai gaya Word.', tag: 'Inti' },
  { id: 'referensi', ikon: '🔗', judul: 'Referensi Jurnal Valid', desc: 'Pencarian artikel SINTA S1–S6 dan Scopus Q1–Q4, simpan koleksi, ekspor RIS & Excel.', tag: 'SINTA & Scopus' },
  { id: 'verifikasi', ikon: '🕵️', judul: 'Verifikasi Sitasi', desc: 'Setiap kutipan dicek apakah benar didukung isi artikel — lengkap dengan kalimat dan halaman.', tag: 'Anti-halusinasi' },
  { id: 'parafrase', ikon: '🔁', judul: 'Parafrase Anti-plagiasi', desc: 'Parafrase mengalir realtime dengan tiga tingkat perubahan dan gaya akademik.', tag: 'Realtime' },
  { id: 'plagiasi', ikon: '🛡️', judul: 'Cek Plagiasi Turnitin', desc: 'Laporan resmi ≤24 jam, pengecualian daftar pustaka, arsip 60 hari.', tag: 'HOT' },
  { id: 'ppt', ikon: '🖼️', judul: 'Generate PPT', desc: '21 tema warna profesional, struktur seminar proposal & hasil, ekspor .pptx.', tag: 'Presentasi' },
  { id: 'sidang', ikon: '🎤', judul: 'Simulasi Sidang', desc: 'Empat karakter penguji, tiga gaya, penguji bersuara, rapor 6 aspek.', tag: 'Latihan' },
  { id: 'olahdata', ikon: '📊', judul: 'Olah Data', desc: 'SPSS, SmartPLS, EViews, analisis kualitatif, analisis dokumen, transkripsi.', tag: 'Statistik' },
  { id: 'word', ikon: '📝', judul: 'Mantra Word', desc: 'Editor dokumen di browser dengan panel AI: tambah sitasi, parafrase, tinjau.', tag: 'ONLYOFFICE' },
  { id: 'addin', ikon: '🧩', judul: 'Add-in Microsoft Word', desc: 'Tulis sub-bab kosong langsung di dokumen Word Anda, tanpa pindah aplikasi.', tag: 'Plugin' },
  { id: 'pedoman', ikon: '🏛️', judul: 'Pedoman Kampus', desc: 'Unggah pedoman sekali; margin, font, spasi, dan gaya sitasi diterapkan otomatis.', tag: 'Otomatis' },
  { id: 'novelty', ikon: '🔬', judul: 'Temukan Novelty', desc: 'Peta teori–populasi–metode dari abstrak artikel nyata dan celah penelitiannya.', tag: 'Riset' },
];

export const TESTIMONI = [
  { nama: 'Nadia P.', kampus: 'UIN Sunan Kalijaga', teks: 'Bab II yang biasanya 3 minggu selesai 4 hari. Referensinya benar-benar bisa diklik dan cocok isinya.' },
  { nama: 'Rizky A.', kampus: 'Universitas Brawijaya', teks: 'Simulasi sidangnya bikin deg-degan, tapi pertanyaan penguji asli kemarin hampir sama.' },
  { nama: 'Bu Retno', kampus: 'Dosen, Unnes', teks: 'Saya pakai untuk membimbing 8 mahasiswa. Cek sitasi menghemat waktu review.' },
  { nama: 'Fajar M.', kampus: 'Universitas Terbuka', teks: 'Karil UT saya lolos dengan Turnitin 18%. Formatnya otomatis sesuai panduan.' },
];

export const FAQ = [
  { q: 'Apakah naskah yang dihasilkan bisa langsung dikumpulkan?', a: 'Hasil generate adalah draf yang harus Anda periksa, lengkapi data lapangan, dan sesuaikan dengan arahan pembimbing. Platform ini alat bantu, bukan pengganti proses akademik.' },
  { q: 'Bagaimana sistem kredit bekerja?', a: 'Satu kali generate sub-bab memakai 6 kredit (bab penutup 2, lampiran 1). Bab I–V sekitar 27 kredit. Cek plagiasi 45 kredit per file. Kredit tidak hangus selama langganan aktif.' },
  { q: 'Apakah referensinya nyata?', a: 'Ya. Metadata diambil dari sumber ber-DOI (Crossref/OpenAlex/DOAJ) dan direktori SINTA. Fitur Verifikasi Referensi menandai kutipan yang tidak didukung isi artikel.' },
  { q: 'Bisa dipakai untuk tesis dan disertasi?', a: 'Bisa, pada paket Profesor. Tersedia mode S2/S3 dengan kedalaman teori, kebaruan, dan standar publikasi yang berbeda.' },
  { q: 'Apakah data saya aman?', a: 'Dokumen disimpan terenkripsi, hanya dapat diakses akun Anda. Laporan plagiasi dihapus otomatis setelah 60 hari.' },
  { q: 'Apakah ada garansi lolos Turnitin?', a: 'Tidak ada garansi skor, karena bergantung pada naskah. Kami menyediakan alat parafrase, cek sitasi, dan laporan resmi untuk membantu Anda menurunkannya.' },
  { q: 'Bisa berhenti kapan saja?', a: 'Bisa. Langganan tidak diperpanjang otomatis. Refund mengikuti kebijakan pada halaman Refund.' },
  { q: 'Apakah tersedia untuk institusi?', a: 'Ya, paket University 20/50/100 akun dengan dashboard admin, laporan pemakaian, dan invoice.' },
];

export const BLOG = [
  { slug: 'cara-menentukan-judul-skripsi', judul: '7 Cara Menentukan Judul Skripsi yang Layak dan Cepat Disetujui', tanggal: '2026-11-28', kategori: 'Skripsi', ringkas: 'Judul yang baik lahir dari fenomena, bukan dari ketersediaan data. Ini urutan berpikirnya.' },
  { slug: 'memahami-sinta-dan-scopus', judul: 'Memahami SINTA dan Scopus: Panduan Memilih Jurnal Target', tanggal: '2026-11-20', kategori: 'Publikasi', ringkas: 'Perbedaan peringkat, kuartil, biaya, dan waktu review yang wajib diketahui sebelum submit.' },
  { slug: 'menurunkan-turnitin-tanpa-mengubah-makna', judul: 'Menurunkan Skor Turnitin Tanpa Mengubah Makna', tanggal: '2026-11-12', kategori: 'Plagiasi', ringkas: 'Teknik parafrase struktural, sitasi yang benar, dan kesalahan umum yang justru menaikkan skor.' },
  { slug: 'uji-prasyarat-yang-sering-terlewat', judul: 'Uji Prasyarat yang Sering Terlewat dalam Skripsi Kuantitatif', tanggal: '2026-11-02', kategori: 'Metodologi', ringkas: 'Normalitas, homogenitas, linearitas, multikolinearitas — kapan wajib dan bagaimana melaporkannya.' },
  { slug: 'menyusun-bab-2-studi-terdahulu', judul: 'Menyusun Tabel Studi Terdahulu yang Kritis, Bukan Sekadar Daftar', tanggal: '2026-10-25', kategori: 'Skripsi', ringkas: 'Kolom wajib, cara membaca gap, dan pola paragraf sintesis setelah tabel.' },
  { slug: 'strategi-menjawab-penguji', judul: 'Strategi Menjawab Penguji Tanpa Kehilangan Argumen', tanggal: '2026-10-15', kategori: 'Sidang', ringkas: 'Tiga pola jawaban: akui, klarifikasi, dan tunjukkan bukti. Plus kalimat penyelamat.' },
];

export const PANDUAN_SEKSI = [
  { id: 'mulai', judul: 'Mulai dari mana?', langkah: ['Buat akun & pilih paket', 'Lengkapi onboarding (jenjang, kampus, jurusan)', 'Unggah pedoman kampus (opsional, disarankan)', 'Buat proyek baru di Proyek Penelitian', 'Generate sub-bab pertama di Studio'] },
  { id: 'kredit', judul: 'Cara kerja kredit', langkah: ['1 sub-bab = 6 kredit; bab penutup 2 kredit; lampiran 1 kredit', 'Bab I–V ≈ 27 kredit', 'Artikel jurnal 13 kredit', 'Cek plagiasi 45 kredit/file', 'Kredit dipotong hanya jika generate berhasil'] },
  { id: 'studio', judul: 'Memakai Studio', langkah: ['Pilih bab lalu sub-bab', 'Tulis arahan tambahan (opsional)', 'Klik Generate — berjalan di latar belakang', 'Tinjau hasil: Draf AI → Diterima', 'Unduh Word atau buka Mode Word'] },
  { id: 'referensi', judul: 'Mengelola referensi', langkah: ['Cari artikel di Cari Artikel', 'Simpan ke koleksi', 'Sitir dari Studio dengan tombol Tambah Sitasi', 'Ekspor RIS untuk Mendeley/Zotero'] },
  { id: 'plagiasi', judul: 'Cek plagiasi', langkah: ['Siapkan file .docx/.pdf ≤10 MB', 'Unggah di Cek Plagiasi', 'Tunggu status: menunggu → diperiksa → hasil', 'Unduh laporan PDF (tersedia 60 hari)'] },
  { id: 'addin', judul: 'Add-in Word', langkah: ['Buka Pengaturan → Kunci API → Buat kunci', 'Unduh manifest.xml dari halaman Plugin Word', 'Sideload ke Word (Windows/Mac)', 'Buka panel Mantra di tab Home', 'Atau hubungkan via /hubungkan dengan kode pairing'] },
];

export const LEGAL = {
  syarat: `1. Penerimaan Ketentuan
Dengan membuat akun, Anda menyetujui ketentuan layanan ini.

2. Deskripsi Layanan
Mantra Riset adalah alat bantu penulisan akademik berbasis AI. Layanan menyediakan draf, referensi, dan alat analisis. Layanan bukan jasa penulisan jasa (ghostwriting) dan tidak menjamin kelulusan atau penerimaan publikasi.

3. Integritas Akademik
Pengguna wajib mematuhi kebijakan institusinya. Draf AI wajib diperiksa, diverifikasi, dan disunting sebelum diserahkan. Pengguna bertanggung jawab penuh atas karya akhir.

4. Akun dan Keamanan
Anda bertanggung jawab menjaga kerahasiaan kredensial dan kunci API. Aktivitas yang terjadi melalui akun Anda dianggap atas persetujuan Anda.

5. Kredit dan Pembayaran
Kredit dibeli di muka dan tidak dapat dipindahtangankan. Kredit tidak dapat diuangkan kembali, kecuali diatur lain dalam kebijakan refund.

6. Batasan Tanggung Jawab
Layanan disediakan "sebagaimana adanya". Kami tidak bertanggung jawab atas kerugian tidak langsung akibat penggunaan layanan.

7. Perubahan
Ketentuan dapat diperbarui; perubahan material akan diberitahukan melalui aplikasi atau email.`,
  privasi: `1. Data yang Kami Kumpulkan
Nama, email, foto profil, institusi, jurusan, jenjang; dokumen yang Anda unggah; riwayat penggunaan dan kredit; data perangkat dan log teknis.

2. Tujuan Pemrosesan
Menyediakan layanan, memproses generate, menagih langganan, mencegah penyalahgunaan, dan meningkatkan kualitas.

3. Dasar Hukum
Pelaksanaan kontrak, persetujuan, dan kepentingan sah yang sah menurut UU PDP No. 27/2022.

4. Penyimpanan dan Keamanan
Data disimpan terenkripsi saat transit (TLS) dan saat diam. Akses dibatasi pada personel berwenang.

5. Pembagian Data
Kami tidak menjual data. Data dapat dibagikan kepada pemroses (penyedia infrastruktur, pembayaran, pemeriksa plagiasi) sebatas diperlukan.

6. Retensi
Laporan plagiasi 60 hari; dokumen proyek selama akun aktif; log teknis hingga 90 hari.

7. Hak Anda
Akses, koreksi, penghapusan, pembatasan, dan portabilitas data. Hubungi privasi@mantrariset.com.

8. Cookie
Kami menggunakan cookie sesi, keamanan (CSRF), dan analitik. Anda dapat mengatur preferensi melalui pengaturan peramban.`,
  refund: `Kebijakan Refund
1. Pembelian kredit dan langganan bersifat final setelah kredit digunakan.
2. Refund penuh dapat diajukan dalam 3×24 jam bila kredit belum digunakan sama sekali.
3. Refund sebagian (maksimal 50%) dapat dipertimbangkan bila terjadi gangguan layanan berkepanjangan dari pihak kami.
4. Layanan pihak ketiga yang sudah terpakai (mis. pemeriksaan Turnitin) tidak dapat direfund.
5. Pengajuan refund melalui halaman Kontak atau email billing@mantrariset.com dengan menyertakan ID transaksi.
6. Proses verifikasi 3–7 hari kerja; dana dikembalikan ke metode pembayaran asal.`,
};

export const KONTAK = {
  email: 'halo@mantrariset.com',
  billing: 'billing@mantrariset.com',
  privasi: 'privasi@mantrariset.com',
  wa: '+62 812-0000-0000',
  jam: 'Senin–Jumat, 09.00–17.00 WIB',
  alamat: 'Yogyakarta, Indonesia',
};

export const STATISTIK = [
  { angka: '12.034', label: 'Jurnal SINTA terindeks' },
  { angka: '27', label: 'Kredit rata-rata skripsi' },
  { angka: '≤24 jam', label: 'Laporan cek plagiasi' },
  { angka: '4', label: 'Karakter penguji sidang' },
];