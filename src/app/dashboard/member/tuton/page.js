import ToolPage from '@/components/ToolPage';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Tuton UT' };

export default function Page() {
  return (
    <ToolPage
      kind="tuton"
      judul="Tuton UT"
      desc="Tugas & Diskusi Tutorial Online Universitas Terbuka"
      kredit={1}
      aksi="Buat & tempel soal"
      catatan="Halaman ini untuk Tugas & Diskusi tutorial online Universitas Terbuka — satu mata kuliah satu proyek. 3 kredit per Tugas, 1 per Diskusi."
      extra={
        <p className="muted mb-4 text-xs">
          Langkah: 1) Tempel lembar soal 2) Tulis jawaban 3) Unduh BJT — berkas Word bersampul resmi, satu per item.
        </p>
      }
      fields={[
        { type: 'heading', label: 'Mata kuliah' },
        { name: 'mk', label: 'Nama mata kuliah', required: true, placeholder: 'mis. Perilaku Organisasi' },
        { name: 'kode', label: 'Kode mata kuliah', placeholder: 'mis. EKMA4158' },
        { type: 'heading', label: 'Identitas di sampul BJT', sub: 'Tercetak di halaman depan Buku Jawaban Tugas. Bisa diubah nanti.' },
        { name: 'nama', label: 'Nama lengkap', required: true },
        { name: 'nim', label: 'NIM', required: true },
        { name: 'upbjj', label: 'UPBJJ', placeholder: 'mis. 21 / Jakarta' },
        { name: 'masa', label: 'Masa ujian', placeholder: 'mis. 2026.2' },
        { name: 'soal', label: 'Lembar soal (Tugas / Diskusi)', type: 'textarea', required: true, rows: 6, placeholder: 'Tempel lembar soal apa adanya dari e-learning…' },
      ]}
    />
  );
}
