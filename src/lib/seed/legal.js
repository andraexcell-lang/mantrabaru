// Dibuat oleh scripts/live/ekstrak-legal.mjs dari capture live (docs/live-capture).
// Teks & urutan seksi persis halaman live; jangan diubah tanpa mengekstrak ulang.
export const LEGAL_LIVE = {
  "privasi": {
    "diperbarui": "Juni 2026",
    "seksi": [
      {
        "judul": "1. Data yang Kami Kumpulkan",
        "paragraf": [
          "Kami mengumpulkan data akun (nama, email, nomor HP), data profil akademik (universitas, jurusan, jenjang), dokumen panduan kampus yang kamu unggah, serta konten proyek skripsimu."
        ]
      },
      {
        "judul": "2. Penggunaan Data",
        "paragraf": [
          "Data digunakan untuk menjalankan layanan: menyesuaikan hasil AI dengan format kampusmu, memproses pembayaran, dan memberi dukungan. Kami tidak menjual data pribadimu kepada pihak ketiga."
        ]
      },
      {
        "judul": "3. Keamanan",
        "paragraf": [
          "Kata sandi di-hash dengan Argon2id. Dokumen disimpan pada object storage dengan akses terbatas (signed URL). Data sensitif dienkripsi dan koneksi memakai HTTPS."
        ]
      },
      {
        "judul": "4. Akses Staf untuk Dukungan",
        "paragraf": [
          "Untuk membantu menyelesaikan kendala yang kamu laporkan serta meningkatkan kualitas layanan, staf resmi Mantra Riset (peran admin/owner) dapat mengakses akun dan konten proyekmu secara terbatas dan hanya-baca. Kami tidak akan mengubah data atau karyamu tanpa sepengetahuanmu, tidak pernah melihat kata sandimu (tersimpan ter-hash), dan setiap akses tercatat dalam log audit internal. Akses ini semata untuk dukungan teknis dan pengembangan produk, bukan untuk tujuan lain, dan tidak dibagikan ke pihak ketiga."
        ]
      },
      {
        "judul": "5. Hak Kamu (UU PDP)",
        "paragraf": [
          "Kamu berhak mengakses, memperbaiki, dan menghapus data pribadimu. Penghapusan akun tersedia di menu Pengaturan dan akan menghapus data terkait sesuai retensi yang berlaku."
        ]
      }
    ]
  },
  "refund": {
    "diperbarui": "Oktober 2026",
    "seksi": [
      {
        "judul": "1. Bimbingan Mentor — Tanpa Refund",
        "paragraf": [
          "Seluruh pembayaran sesi bimbingan mentor bersifat final. TIDAK ADA REFUND dalam kondisi apapun setelah pembayaran dikonfirmasi. Kebijakan ini ditampilkan secara eksplisit di halaman checkout sebelum kamu menyelesaikan pembayaran."
        ]
      },
      {
        "judul": "2. Reschedule & Pembatalan Sesi",
        "paragraf": [
          "Kamu dapat melakukan reschedule maksimal 24 jam sebelum sesi; kuota sesi akan dikembalikan. Pembatalan lebih dari 24 jam sebelum sesi mengembalikan kuota (bukan uang). Pembatalan kurang dari 24 jam membuat sesi dianggap terpakai.",
          "Jika mentor membatalkan sesi kurang dari 24 jam, kuota sesi dikembalikan penuh ke akunmu."
        ]
      },
      {
        "judul": "3. Subscription",
        "paragraf": [
          "Tidak ada auto-charge. Pembayaran subscription bersifat manual dan final untuk periode berjalan. Kamu dapat berhenti berlangganan kapan saja untuk periode berikutnya.",
          "Kredit yang tidak terpakai sampai masa aktif berakhir tidak dapat diuangkan atau dikembalikan. Ketentuan lengkap tentang kredit, masa aktif, dan top-up ada di Syarat & Ketentuan bagian 5."
        ]
      },
      {
        "judul": "4. Peninjauan Pembayaran",
        "paragraf": [
          "Bila terjadi kekeliruan pembayaran — terbayar dua kali, salah membeli paket, sudah membayar tetapi paket tidak aktif, atau fitur berbayar tidak dapat digunakan karena gangguan dari pihak kami — kamu dapat mengajukan peninjauan dari halaman Billing (masuk ke akunmu, lalu pilih \"Ajukan peninjauan\").",
          "Setiap pengajuan kami periksa paling lambat 2×24 jam hari kerja. Paketmu tetap aktif selama ditinjau. Hasilnya dapat berupa penolakan disertai alasan, kompensasi kredit, atau pengembalian dana.",
          "Bila pengembalian dana disetujui, paket yang direfund dihentikan dan kreditnya dihapus saat itu juga, dan nominalnya dikurangi kredit yang sudah terpakai sesuai Syarat & Ketentuan bagian 5. Dana ditransfer secara manual ke rekening yang kamu informasikan kepada admin."
        ]
      }
    ]
  },
  "syarat": {
    "diperbarui": "Oktober 2026",
    "seksi": [
      {
        "judul": "1. Penerimaan Ketentuan",
        "paragraf": [
          "Dengan mendaftar dan menggunakan Mantra Riset, kamu menyetujui seluruh syarat dan ketentuan ini."
        ]
      },
      {
        "judul": "2. Penggunaan Layanan & Hasil AI",
        "paragraf": [
          "Mantra Riset adalah alat bantu penulisan akademik. Hasil yang dihasilkan AI wajib kamu tinjau, edit, dan pertanggungjawabkan sendiri. Kamu bertanggung jawab penuh atas keaslian dan integritas akademik karyamu.",
          "Hasil AI adalah DRAFT AWAL, bukan karya final. Kamu WAJIB mendalami, mengkritisi, memverifikasi fakta, data, referensi, dan kutipan dari sumber primer/jurnal tepercaya, serta merevisinya secara menyeluruh sebelum digunakan sebagai skripsi, tesis, disertasi, atau karya ilmiah.",
          "Penggunaan layanan ini tunduk dan sejalan dengan Permendiknas No. 17 Tahun 2010 tentang Pencegahan dan Penanggulangan Plagiat di Perguruan Tinggi. Tanggung jawab atas orisinalitas dan pencegahan plagiarisme sepenuhnya berada pada pengguna.",
          "Dilarang menyalahgunakan layanan untuk plagiarisme, kecurangan akademik, atau tindakan yang melanggar peraturan kampusmu."
        ]
      },
      {
        "judul": "3. Akun & Keamanan",
        "paragraf": [
          "Kamu bertanggung jawab menjaga kerahasiaan kredensial akunmu. Setiap aktivitas yang terjadi melalui akunmu menjadi tanggung jawabmu."
        ]
      },
      {
        "judul": "4. Pembayaran",
        "paragraf": [
          "Pembayaran bersifat manual tanpa auto-charge. Paket tidak diperpanjang otomatis dan kartu/akunmu tidak pernah ditagih ulang tanpa kamu memulai pembayaran baru.",
          "Nominal yang harus dibayar lewat QRIS ditambah kode unik Rp100–Rp999 di bawah ribuan. Kode unik itu bukan biaya layanan, melainkan penanda agar pembayaranmu terverifikasi otomatis, karena itu nominalnya harus dibayar tepat sesuai yang tertera.",
          "Pembayaran yang sudah masuk bersifat final untuk periode berjalan. Lihat Kebijakan Refund untuk ketentuan pengembalian dana."
        ]
      },
      {
        "judul": "5. Kredit & Masa Aktif",
        "paragraf": [
          "Kredit adalah satuan pemakaian fitur AI di Mantra Riset, bukan saldo uang. Kredit tidak dapat diuangkan, dipindahkan ke akun lain, atau ditukar dengan layanan di luar Mantra Riset.",
          "Kredit melekat pada masa aktif paket. Setelah masa aktif berakhir, akun kembali ke status gratis dan sisa kredit tidak dapat digunakan lagi atau hangus. Tanggal berakhirnya masa aktif ditampilkan di halaman Billing, dan kami sarankan kamu memeriksanya sebelum membeli atau menghabiskan kredit.",
          "Selama masa aktif paket berbayarmu masih lebih dari 7 hari, paket baru tidak bisa dibeli dari halaman paket — gunakan Upgrade (cukup bayar selisihnya) atau Top-up. Bila paket baru aktif ketika paket lama masih berjalan, sisa kredit paket lama ikut dibawa dan masa aktif yang lebih panjang dipertahankan. Paket yang sudah berakhir tidak membawa sisa kredit.",
          "Untuk menambah kredit tanpa menghanguskan sisa, gunakan Top-up: kredit top-up ditambahkan ke sisa kredit yang berjalan dan sekaligus memperpanjang masa aktif selama 15 hari. Top-up hanya tersedia untuk akun yang paket berlangganannya masih aktif.",
          "Kredit yang telanjur terpotong untuk pekerjaan yang gagal diproses dikembalikan ke saldomu secara otomatis. Khusus Cek Plagiasi, kredit baru dipotong setelah dokumen diterima sistem pemeriksa, sehingga dokumen yang ditolak tidak memotong kredit.",
          "Jumlah kredit yang dibutuhkan tiap fitur dapat berubah sewaktu-waktu mengikuti biaya layanan. Perubahan hanya berlaku untuk pemakaian setelah tanggal perubahan dan tidak mengurangi kredit yang sudah ada di akunmu.",
          "Setiap paket punya jumlah kredit yang tertera saat kamu membelinya, termasuk paket Profesor Tahunan yang berkuota 3.500 kredit untuk satu tahun. Kuota itu berlaku sejak pembelian dan tidak kami kurangi di tengah masa aktif.",
          "Bila kami perlu mengubah kuota sebuah paket, perubahannya berlaku untuk pembelian BARU. Untuk paket yang sudah kamu bayar, kami memberi tahu lebih dulu paling lambat 14 hari sebelum berlaku, dan selama tenggat itu kamu berhak membatalkan serta menerima pengembalian dana sebesar harga yang kamu bayar dikurangi kredit yang sudah terpakai. Dengan menolak perubahan, masa aktif paketmu berakhir pada tanggal pengembalian dana.",
          "Tarif pengembalian dana itu Rp500 per kredit terpakai. Angkanya kami buka apa adanya: Rp400 adalah biaya layanan AI dan pemeriksa plagiarisme yang benar-benar kami bayarkan untuk setiap kredit, dan Rp100 sisanya biaya penyelenggaraan. Tarif ini lebih murah daripada harga kredit eceran mana pun di Mantra Riset."
        ]
      },
      {
        "judul": "6. Hak Menghapus Akun",
        "paragraf": [
          "Sesuai UU Perlindungan Data Pribadi, kamu berhak menghapus akun beserta datamu kapan saja melalui menu Pengaturan."
        ]
      }
    ]
  }
};
