import ToolPage from '@/components/ToolPage';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Custom Skripsi' };

export default function Page() {
  return (
    <ToolPage
      kind="custom"
      judul="Lanjutkan Skripsi"
      desc="Untuk skripsi yang sudah berjalan di luar sistem ini. Unggah filenya, lalu lanjutkan bab yang belum selesai."
      kredit={6}
      aksi="Analisis & lanjutkan"
      catatan="Bab yang ditulis di sini mengikuti tulisanmu — populasi, sampel, variabel, dan uji statistik diambil persis dari metodologi milikmu, bukan ditetapkan ulang oleh AI. Draft tersimpan otomatis di browser ini."
      extra={
        <p className="muted mb-4 text-xs">
          Sistem menilai tiap bab: yang <b>sudah selesai</b> dipakai apa adanya dan langsung tercentang, yang <b>belum</b> kamu susun sendiri lalu ditulis di sini. Bisa sampai Bab VII bila kampusmu memakainya.
        </p>
      }
      fields={[
        { name: 'judul', label: 'Judul penelitian', required: true, placeholder: 'Ketik judul skripsi/tesis/disertasi' },
        { type: 'heading', label: 'Jenis dan metode penelitian' },
        { name: 'jenis', label: 'Jenis penelitian', type: 'select', options: ['Skripsi (S1)', 'Tesis (S2)', 'Disertasi (S3)'] },
        { name: 'metode', label: 'Metode penelitian', type: 'select', options: ['Kualitatif', 'Kuantitatif', 'Kuantitatif — Data Sekunder', 'Studi Pustaka', 'PTK', 'R&D', 'Mixed Method', 'Hukum Normatif', 'Hukum Empiris', 'Eksperimen / Rekayasa'], hint: 'Mengubah jenis/metode akan menyetel ulang outline default.' },
        { type: 'heading', label: 'Identitas mahasiswa dan kampus', sub: 'Data ini akan ditampilkan pada halaman sampul.' },
        { name: 'nama', label: 'Nama lengkap', placeholder: 'Nama lengkap' },
        { name: 'nim', label: 'NIM', placeholder: 'Nomor Induk Mahasiswa' },
        { name: 'kampus', label: 'Nama kampus', placeholder: 'Universitas' },
        { name: 'prodi', label: 'Jurusan / Program studi', placeholder: 'Program studi' },
        { name: 'fakultas', label: 'Fakultas', placeholder: 'Masukkan nama fakultas' },
        { type: 'heading', label: 'Skripsi yang Sedang Berjalan *' },
        { type: 'note', label: 'Unggah skripsimu yang sedang berjalan (.pdf / .docx). Bab yang ada di filemu dipakai apa adanya (termasuk yang baru sebagian); bab yang belum kamu susun sendiri lalu ditulis di sini. Minimal Bab I harus sudah selesai di filemu.' },
        { type: 'heading', label: 'Pengaturan sitasi', sub: 'Sesuaikan referensi dan format penulisan dengan kebutuhan penelitianmu.' },
        { name: 'tahun', label: 'Sortir tahun (min)', type: 'select', options: ['Semua', '2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015', '2014', '2013', '2012', '2011', '2010', '2009', '2008', '2007', '2006'], hint: 'Untuk jurnal. Buku teori & metodologi dibebaskan.' },
        { name: 'referensiDari', label: 'Referensi dari', type: 'select', options: ['Indonesia + Internasional', 'Utama Indonesia', 'Utama Internasional'], hint: 'Asal referensi, terpisah dari bahasa penulisan.' },
        { name: 'gayaSitasi', label: 'Gaya sitasi', type: 'select', options: ['APA 7th', 'Harvard', 'IEEE', 'Vancouver', 'MLA 9th', 'Chicago', 'Chicago Fullnote (Footnote)', 'Turabian (Footnote)'] },
        { name: 'bahasa', label: 'Bahasa penulisan', type: 'select', options: ['Indonesia', 'Inggris', 'Melayu', 'Arab'] },
        { type: 'heading', label: 'Susunan BAB', sub: '5 bab · 25 sub-bab. Bab yang sudah selesai di filemu terkunci mengikuti tulisanmu; sisanya bisa kamu atur.' },
      ]}
    />
  );
}
