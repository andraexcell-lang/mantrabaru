import ToolPage from '@/components/ToolPage';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Buat Artikel Sinta' };

const METODE = ['Kuantitatif', 'Kualitatif', 'Mixed Method', 'Eksperimen / Rekayasa', 'R&D (Pengembangan)', 'PTK (Penelitian Tindakan Kelas)', 'Kuantitatif — Data Sekunder', 'Studi Pustaka', 'Hukum Normatif', 'Hukum Empiris'];

export default function Page() {
  return (
    <ToolPage
      kind="artikel-sinta"
      judul="Buat Artikel Sinta"
      desc="Pilih target Sinta & jurnal, lalu AI menyusun artikel IMRAD. Template jurnal opsional — bila diunggah, format Word mengikuti pedoman jurnalmu."
      kredit={13}
      aksi="Susun artikel"
      fields={[
        { name: 'judul', label: 'Judul Artikel', required: true, placeholder: 'Ketik judul artikel, atau gunakan Brainstorming Judul' },
        { name: 'sinta', label: 'Target publikasi Sinta', type: 'select', options: ['Sinta 1', 'Sinta 2', 'Sinta 3', 'Sinta 4', 'Sinta 5', 'Sinta 6'], hint: 'Sinta 1 = akreditasi tertinggi, Sinta 6 = terendah.' },
        { name: 'jurnal', label: 'Sudah punya jurnal tujuan? Cari dari namanya', placeholder: 'Mis. Jurnal Pendidikan Matematika, Cakrawala Pendidikan, JIPI…', hint: 'Mencocokkan setiap kata ke judul jurnal di direktori Sinta kami. Belum tahu mau ke jurnal mana? Pakai pencarian tema di bawah.' },
        { name: 'scope', label: 'Scope / Tema Artikel', placeholder: 'Mis. Pendidikan Matematika, Teknik Informatika, Kesehatan Masyarakat…' },
        { name: 'jenisPenelitian', label: 'Jenis Penelitian', type: 'select', options: ['Empiris', 'Systematic Literature Review'] },
        { name: 'metode', label: 'Metode penelitian', type: 'select', options: METODE },
        { name: 'penulis', label: 'Penulis', optional: true, placeholder: 'Nama lengkap penulis utama (maks 5)' },
        { name: 'fenomena', label: 'Fenomena di Lokasi Penelitian', type: 'textarea', optional: true, rows: 4, placeholder: 'Contoh: Di SMAN 1 X, 62% siswa belum memanfaatkan e-library; rata-rata skor literasi digital 48/100 (survei 2024)…' },
        { type: 'heading', label: 'Pengaturan sitasi', sub: 'Sesuaikan referensi dan format penulisan dengan kebutuhan artikelmu.' },
        { name: 'tahun', label: 'Sortir tahun (minimal)', type: 'select', options: ['Semua', '2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015', '2014', '2013', '2012', '2011', '2010', '2009', '2008', '2007', '2006'] },
        { name: 'referensiDari', label: 'Referensi dari', type: 'select', options: ['Indonesia + Internasional', 'Utama Indonesia', 'Utama Internasional'] },
        { name: 'gayaSitasi', label: 'Gaya sitasi', type: 'select', options: ['APA 7th', 'Harvard', 'IEEE', 'Vancouver', 'MLA 9th', 'Chicago', 'Chicago Fullnote (Footnote)', 'Turabian (Footnote)'] },
        { name: 'bahasa', label: 'Bahasa penulisan', type: 'select', options: ['Indonesia', 'Inggris (English)', 'Melayu', 'Spanyol (Español)', 'Prancis (Français)', 'Mandarin (中文)', 'Hindi (हिन्दी)', 'Arab (العربية)'] },
        { type: 'heading', label: 'Sumber referensi' },
        { name: 'halaman', label: 'Target jumlah halaman', placeholder: '10–15' },
        { name: 'jumlahReferensi', label: 'Target jumlah referensi', placeholder: 'mis. 25' },
      ]}
    />
  );
}
