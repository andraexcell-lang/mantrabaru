import ToolPage from '@/components/ToolPage';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Brainstorming Judul' };

export default function Page() {
  return (
    <ToolPage
      kind="brainstorming"
      judul="Brainstorming Judul"
      desc="Temukan 10 ide judul penelitian sesuai topik dan kebutuhanmu."
      kredit={0}
      aksi="Buat 10 Judul"
      catatan="Lengkapi topik untuk mulai membuat judul. Gratis 3× cari judul."
      extra={<p className="muted mb-4 text-xs">Hasil judul akan muncul di sini setelah kamu generate.</p>}
      fields={[
        { type: 'heading', nomor: 1, label: 'Topik penelitian', sub: 'Mulai dari topik yang ingin kamu teliti.' },
        { name: 'topik', label: 'Topik umum', type: 'textarea', rows: 3, placeholder: 'Contoh: Pengaruh media sosial terhadap prestasi belajar siswa SMA' },
        { name: 'bahasa', label: 'Bahasa judul', type: 'select', options: ['Indonesia', 'Inggris (English)'], hint: 'Dipilih otomatis dari bahasa topikmu — klik untuk mengganti.' },
        { name: 'bidang', label: 'Bidang ilmu', placeholder: 'Contoh: Pendidikan, Ilmu Tafsir, Manajemen' },
        { name: 'lokasi', label: 'Lokasi penelitian', optional: true, placeholder: 'Contoh: SMA Negeri 1 Bandung' },
        { type: 'heading', nomor: 2, label: 'Jenis dan metode', sub: 'Pilih jenis karya dan metode penelitian yang sesuai.' },
        { name: 'jangkaKarya', label: 'Jenis karya', type: 'select', options: ['Skripsi', 'Tesis', 'Disertasi', 'Artikel Sinta', 'Artikel Scopus', 'Review Literatur (SLR)'], hint: 'Judul terpilih akan diarahkan ke jenis karya ini.' },
        { name: 'metode', label: 'Metode penelitian', type: 'select', options: ['Kualitatif', 'Kuantitatif', 'Kuantitatif (Data Sekunder)', 'Studi Pustaka', 'PTK', 'R&D', 'Mixed Method', 'Hukum Normatif', 'Hukum Empiris', 'Eksperimen/Rekayasa', 'Belum tahu'] },
        { type: 'heading', nomor: 3, label: 'Pengaturan variabel', sub: 'Atur jumlah variabel dan peran variabel tambahan jika ada.' },
        { name: 'jumlah', label: 'Jumlah variabel bebas (X)', type: 'select', options: ['1 variabel', '2 variabel', '3 variabel', '4 variabel'], hint: 'Setiap judul menyertakan 1 variabel terikat (Y).' },
        { name: 'tambahan', label: 'Variabel tambahan', type: 'select', options: ['Opsional', 'Mediasi', 'Moderasi', 'Kontrol'], optional: true, hint: 'Pilihan ini akan disertakan pada setiap judul.' },
      ]}
    />
  );
}
