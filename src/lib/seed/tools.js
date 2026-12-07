// Registry seluruh fitur dasbor (sidebar + konfigurasi halaman alat)
// Urutan & judul grup PERSIS sidebar live (dikonfirmasi dari capture
// docs/live-capture/live-now/dashboard-member.html + label.json):
// tanpa judul: Dashboard, AI Mantra Riset, Cek Plagiasi HOT
// Penelitian / Uji & Revisi / (tanpa judul: Parafrase..Karil UT)
// Pendampingan (Grup Diskusi, Tanya Dosen AI, Tutorial, Pembelajaran) / Akun
export const GRUP_SIDEBAR = [
  { id: 'ai', label: '', item: ['dashboard', 'asisten', 'turnitin'] },
  { id: 'riset', label: 'Penelitian', item: ['proyek', 'pedoman-kampus', 'brainstorming', 'kelayakan-judul', 'novelty', 'citation', 'cari-ebook', 'olah-data', 'ppt', 'custom'] },
  { id: 'uji', label: 'Uji & Revisi', item: ['sidang', 'verifikasi-referensi', 'revisi', 'rapihkan'] },
  { id: 'uji-lanjut', label: '', item: ['parafrase', 'penulisan', 'word', 'karil'] },
  { id: 'damping', label: 'Pendampingan', item: ['komunitas', 'dosen-ai', 'tutorial', 'pembelajaran'] },
  { id: 'akun', label: 'Akun', item: ['kredit', 'billing', 'affiliate', 'settings'] },
];

export const TOOLS = {
  dashboard: { label: 'Dashboard', href: '/dashboard/member', ikon: '🏠', desc: 'Ringkasan kredit, proyek, dan aktivitas.', kredit: 0 },
  asisten: { label: 'AI Mantra Riset', href: '/dashboard/member/asisten', ikon: '✨', desc: 'Asisten riset serba bisa dengan perintah slash.', kredit: 'sesuai aksi' },
  komunitas: { label: 'Grup Diskusi', href: '/dashboard/member/komunitas', ikon: '💬', desc: 'Diskusi, DM, dan presence antar pengguna.', kredit: 0 },
  'dosen-ai': { label: 'Tanya Dosen AI', href: '/dashboard/member/dosen-ai', ikon: '🧑‍🏫', desc: 'Konsultasi metodologi ala dosen pembimbing.', kredit: 1 },
  turnitin: { label: 'Cek Plagiasi', href: '/dashboard/member/turnitin', ikon: '🛡️', desc: 'Pemeriksaan Turnitin manual, laporan PDF.', kredit: 45, hot: true },
  drillbit: { label: 'Cek Drillbit', href: '/dashboard/member/drillbit', ikon: '🔍', desc: 'Pemeriksaan kemiripan alternatif.', kredit: 45 },
  proyek: { label: 'Proyek Penelitian', href: '/dashboard/member/proyek', ikon: '📁', desc: 'Kelola semua proyek skripsi/tesis/disertasi.', kredit: 0 },
  'pedoman-kampus': { label: 'Pedoman Kampus', href: '/dashboard/member/pedoman-kampus', ikon: '🏛️', desc: 'Format resmi kampus diterapkan otomatis.', kredit: 0 },
  brainstorming: { label: 'Brainstorming Judul', href: '/dashboard/member/brainstorming', ikon: '💡', desc: '5–10 judul + variabel & metode.', kredit: 1 },
  'kelayakan-judul': { label: 'Kelayakan Judul', href: '/dashboard/member/kelayakan-judul', ikon: '✅', desc: 'Skor kelayakan, kekuatan, gap, saran.', kredit: 0 },
  novelty: { label: 'Temukan Novelty', href: '/dashboard/member/novelty', ikon: '🔬', desc: 'Peta teori, populasi, metode & gap.', kredit: 1 },
  citation: { label: 'Cari Artikel', href: '/dashboard/member/citation', ikon: '🔎', desc: 'Jurnal SINTA & Scopus, ekspor RIS/Excel.', kredit: 0 },
  'cari-ebook': { label: 'Cari Ebook', href: '/dashboard/member/cari-ebook', ikon: '📖', desc: 'Buku & ebook akademik.', kredit: 0 },
  'olah-data': { label: 'Olah Data', href: '/dashboard/member/olah-data', ikon: '📊', desc: '6 alat: transkripsi, SPSS, SmartPLS, EViews, kualitatif, dokumen.', kredit: '1–5' },
  ppt: { label: 'Generate PPT', href: '/dashboard/member/ppt', ikon: '🖼️', desc: '21 tema, ekspor .pptx.', kredit: 6 },
  custom: { label: 'Lanjutkan Skripsi', href: '/dashboard/member/custom', ikon: '⏩', desc: 'Lanjutkan dokumen berjalan tanpa mengulang.', kredit: 6 },
  sidang: { label: 'Simulasi Sidang', href: '/dashboard/member/sidang', ikon: '🎤', desc: 'Penguji AI bersuara + rapor 6 aspek.', kredit: '15 / 25' },
  'verifikasi-referensi': { label: 'Verifikasi Referensi', href: '/dashboard/member/verifikasi-referensi', ikon: '🔗', desc: 'Cek kutipan benar-benar didukung artikel.', kredit: 1 },
  revisi: { label: 'Lab Revisi', href: '/dashboard/member/revisi', ikon: '🧩', desc: 'Revisi sesuai instruksi pembimbing.', kredit: 1 },
  rapihkan: { label: 'Rapihkan Dokumen', href: '/dashboard/member/rapihkan', ikon: '🪄', desc: 'Format ulang dokumen sesuai pedoman.', kredit: 1 },
  parafrase: { label: 'Parafrase', href: '/dashboard/member/parafrase', ikon: '🔁', desc: 'Parafrase realtime anti-plagiasi.', kredit: 1 },
  penulisan: { label: 'AI Writer', href: '/dashboard/member/penulisan', ikon: '✍️', desc: 'Editor + tambah sitasi per blok.', kredit: 1 },
  word: { label: 'Mantra Word', href: '/dashboard/member/word', ikon: '📝', desc: 'Editor dokumen ala Word (ONLYOFFICE).', kredit: 0 },
  karil: { label: 'Karil UT', href: '/dashboard/member/karil', ikon: '🎒', desc: 'Karya ilmiah Universitas Terbuka.', kredit: 13 },
  'artikel-sinta': { label: 'Artikel SINTA', href: '/dashboard/member/artikel-sinta', ikon: '📰', desc: 'Artikel IMRAD + verifikasi akreditasi ISSN.', kredit: 13 },
  'artikel-scopus': { label: 'Artikel Scopus', href: '/dashboard/member/artikel-scopus', ikon: '🌏', desc: 'Artikel Q1–Q4 + SLR/PRISMA.', kredit: 13 },
  tutorial: { label: 'Tutorial', href: '/dashboard/member/tutorial', ikon: '🎬', desc: 'Video & panduan tiap fitur.', kredit: 0 },
  pembelajaran: { label: 'Pembelajaran', href: '/dashboard/member/pembelajaran', ikon: '🎓', desc: '243 materi, 6 jalur, 6 ebook.', kredit: 0 },
  kredit: { label: 'Riwayat Kredit', href: '/dashboard/member/kredit', ikon: '🪙', desc: 'Saldo & ledger pemakaian.', kredit: 0 },
  billing: { label: 'Billing', href: '/dashboard/member/billing', ikon: '💳', desc: 'Langganan, top-up, QRIS.', kredit: 0 },
  affiliate: { label: 'Affiliate', href: '/dashboard/member/affiliate', ikon: '🤝', desc: 'Komisi 10% per referral.', kredit: 0 },
  settings: { label: 'Pengaturan', href: '/dashboard/member/settings', ikon: '⚙️', desc: 'Profil, kunci API, notifikasi, tema.', kredit: 0 },
  studio: { label: 'Studio', href: '/dashboard/member/studio', ikon: '🏗️', desc: 'Ruang kerja penyusunan naskah.', kredit: 0 },
  impor: { label: 'Impor Referensi', href: '/dashboard/member/impor', ikon: '📥', desc: 'Impor daftar pustaka, DOI, BibTeX, atau RIS.', kredit: 0 },
  tuton: { label: 'Tuton UT', href: '/dashboard/member/tuton', ikon: '🎓', desc: 'Bantu jawab soal tutorial online UT.', kredit: 1 },
};

// Konfigurasi formulir alat generik (dipakai halaman tool)
export const TOOL_FORM = {
  'dosen-ai': {
    aksi: 'Tanya Dosen AI', kredit: 1, tombol: 'Kirim pertanyaan',
    fields: [
      { name: 'pertanyaan', label: 'Pertanyaan', type: 'textarea', required: true, placeholder: 'Contoh: Apakah uji ANOVA tepat untuk data saya?' },
      { name: 'persona', label: 'Karakter dosen', type: 'select', options: ['Metodologi (tegas)', 'Pembimbing (suportif)', 'Penguji (kritis)'] },
    ],
  },
  brainstorming: {
    aksi: 'Brainstorming Judul', kredit: 1, tombol: 'Buat judul',
    fields: [
      { name: 'bidang', label: 'Bidang / konsentrasi', type: 'text', required: true, placeholder: 'Manajemen SDM' },
      { name: 'topik', label: 'Topik atau fenomena', type: 'textarea', required: true, placeholder: 'Fenomena turnover pada startup teknologi' },
      { name: 'jenjang', label: 'Jenjang', type: 'select', options: ['S1', 'S2', 'S3'] },
      { name: 'jumlah', label: 'Jumlah judul', type: 'select', options: ['5', '8', '10'] },
    ],
  },
  'kelayakan-judul': {
    aksi: 'Nilai Kelayakan Judul', kredit: 0, tombol: 'Nilai judul',
    fields: [
      { name: 'judul', label: 'Judul yang diusulkan', type: 'textarea', required: true },
      { name: 'alasan', label: 'Alasan memilih', type: 'textarea' },
    ],
  },
  novelty: {
    aksi: 'Temukan Novelty', kredit: 1, tombol: 'Petakan novelty',
    fields: [
      { name: 'abstrak', label: 'Abstrak / ringkasan penelitian', type: 'textarea', required: true },
      { name: 'bidang', label: 'Bidang', type: 'text' },
    ],
  },
  citation: {
    aksi: 'Cari Artikel', kredit: 0, tombol: 'Cari artikel',
    fields: [
      { name: 'kataKunci', label: 'Kata kunci', type: 'text', required: true, placeholder: 'mis. self-regulated learning' },
      { name: 'tahun', label: 'Tahun', type: 'select', options: ['Semua', '2026', '2025', '2024', '2023', '2022', '2021', '2020'] },
      { name: 'indeks', label: 'Indeks', type: 'select', options: ['Semua', 'SINTA S1', 'SINTA S2', 'SINTA S3', 'SINTA S4', 'Scopus Q1', 'Scopus Q2', 'Scopus Q3', 'Scopus Q4'] },
      { name: 'bahasa', label: 'Bahasa', type: 'select', options: ['Semua', 'Indonesia', 'Inggris'] },
    ],
  },
  'cari-ebook': {
    aksi: 'Cari Ebook', kredit: 0, tombol: 'Cari ebook',
    fields: [
      { name: 'q', label: 'Judul / penulis / ISBN', type: 'text', required: true },
      { name: 'bidang', label: 'Bidang', type: 'select', options: ['Semua', 'Metodologi', 'Statistika', 'Pendidikan', 'Manajemen', 'Teknologi'] },
    ],
  },
  parafrase: {
    aksi: 'Parafrase', kredit: 1, tombol: 'Parafrase',
    fields: [
      { name: 'teks', label: 'Teks sumber', type: 'textarea', required: true, rows: 8 },
      { name: 'gaya', label: 'Gaya', type: 'select', options: ['Akademik formal', 'Ringkas', 'Mengalir', 'Formal ketat'] },
      { name: 'tingkat', label: 'Tingkat perubahan', type: 'select', options: ['Ringan', 'Sedang', 'Menyeluruh'] },
    ],
  },
  revisi: {
    aksi: 'Lab Revisi', kredit: 1, tombol: 'Revisi teks',
    fields: [
      { name: 'teks', label: 'Teks yang direvisi', type: 'textarea', required: true, rows: 7 },
      { name: 'instruksi', label: 'Instruksi pembimbing', type: 'textarea', required: true, placeholder: 'Perjelas rumusan masalah dan tambahkan teori.' },
    ],
  },
  rapihkan: {
    aksi: 'Rapihkan Dokumen', kredit: 1, tombol: 'Rapikan',
    fields: [
      { name: 'teks', label: 'Tempel teks dokumen', type: 'textarea', required: true, rows: 8 },
      { name: 'pedoman', label: 'Pedoman', type: 'select', options: ['Pedoman saya', 'APA 7', 'Kampus umum'] },
    ],
  },
  penulisan: {
    aksi: 'AI Writer', kredit: 1, tombol: 'Tulis',
    fields: [
      { name: 'judul', label: 'Judul bagian', type: 'text', required: true },
      { name: 'brief', label: 'Arahan penulisan', type: 'textarea', required: true },
      { name: 'gaya', label: 'Gaya sitasi', type: 'select', options: ['APA 7', 'IEEE', 'MLA 9', 'Chicago'] },
    ],
  },
  'verifikasi-referensi': {
    aksi: 'Verifikasi Referensi', kredit: 1, tombol: 'Verifikasi',
    fields: [
      { name: 'teks', label: 'Paragraf dengan sitasi', type: 'textarea', required: true, rows: 7 },
      { name: 'ketat', label: 'Mode ketat', type: 'select', options: ['Aktif — semua klaim harus didukung', 'Longgar — klaim utama saja'] },
    ],
  },
  'artikel-sinta': {
    aksi: 'Artikel SINTA', kredit: 13, tombol: 'Susun artikel',
    fields: [
      { name: 'judul', label: 'Judul artikel', type: 'text', required: true },
      { name: 'abstrak', label: 'Abstrak penelitian', type: 'textarea', required: true },
      { name: 'jenis', label: 'Jenis', type: 'select', options: ['Penelitian empiris (IMRAD)', 'SLR / PRISMA'] },
      { name: 'issn', label: 'ISSN jurnal target', type: 'text', placeholder: 'mis. 2549-1234' },
    ],
  },
  'artikel-scopus': {
    aksi: 'Artikel Scopus', kredit: 13, tombol: 'Susun artikel',
    fields: [
      { name: 'judul', label: 'Judul artikel (Inggris)', type: 'text', required: true },
      { name: 'abstrak', label: 'Abstrak', type: 'textarea', required: true },
      { name: 'kuartil', label: 'Target kuartil', type: 'select', options: ['Q1', 'Q2', 'Q3', 'Q4'] },
      { name: 'protokol', label: 'Protokol SLR/PRISMA', type: 'select', options: ['Tidak', 'Ya — kata kunci ID+EN', 'Ya — kriteria inklusi/eksklusi'] },
    ],
  },
  karil: {
    aksi: 'Karil UT', kredit: 13, tombol: 'Susun karil',
    fields: [
      { name: 'judul', label: 'Judul karil', type: 'text', required: true },
      { name: 'ringkasan', label: 'Ringkasan isi', type: 'textarea', required: true },
      { name: 'kode', label: 'Kode mata kuliah', type: 'text', defaultValue: 'MKWI4560' },
    ],
  },
  'custom': {
    aksi: 'Lanjutkan Skripsi', kredit: 6, tombol: 'Analisis & lanjutkan',
    fields: [
      { name: 'judul', label: 'Judul skripsi berjalan', type: 'text', required: true },
      { name: 'progres', label: 'Bab yang sudah selesai', type: 'select', options: ['Bab I', 'Bab I–II', 'Bab I–III', 'Bab I–IV'] },
      { name: 'metode', label: 'Metode yang dipakai', type: 'text', placeholder: 'Kuantitatif eksplanatori' },
    ],
  },
  impor: {
    aksi: 'Impor Referensi', kredit: 0, tombol: 'Impor',
    fields: [
      { name: 'daftar', label: 'Tempel daftar pustaka / DOI', type: 'textarea', required: true, rows: 8, placeholder: '10.1016/j.jbusres.2023.113842' },
      { name: 'format', label: 'Format sumber', type: 'select', options: ['Daftar pustaka APA', 'Daftar DOI', 'BibTeX', 'RIS'] },
    ],
  },
  tuton: {
    aksi: 'Tuton UT', kredit: 1, tombol: 'Jawab tuton',
    fields: [
      { name: 'soal', label: 'Soal diskusi tuton', type: 'textarea', required: true },
      { name: 'mk', label: 'Mata kuliah', type: 'text' },
    ],
  },
};

// Daftar perintah persis seperti panel perintah live ("/ untuk perintah").
export const SLASH_ASISTEN = [
  { cmd: '/judul', desc: 'Buatkan 10 judul dari tema & metode' },
  { cmd: '/skripsi', desc: 'Mulai skripsi dari judul yang sudah kamu punya' },
  { cmd: '/tesis', desc: 'Mulai tesis dari judul yang sudah kamu punya' },
  { cmd: '/disertasi', desc: 'Mulai disertasi dari judul yang sudah kamu punya' },
  { cmd: '/sinta', desc: 'Mulai artikel jurnal Sinta dari judulmu' },
  { cmd: '/scopus', desc: 'Mulai artikel jurnal Scopus (Bahasa Inggris)' },
  { cmd: '/parafrase', desc: 'Parafrase teks langsung di chat (biaya dihitung meter)' },
  { cmd: '/ppt', desc: 'Unggah skripsi/proposal → jadi PPT, diunduh dari chat' },
  { cmd: '/cari artikel', desc: 'Cari artikel jurnal: tahun, indeks, asal' },
  { cmd: '/kelayakan judul', desc: 'Nilai kelayakan judulmu: skor, kekuatan, celah — gratis' },
];