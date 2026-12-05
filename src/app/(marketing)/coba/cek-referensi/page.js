import PageHero from '@/components/PageHero';
import AlatForm from '@/components/AlatForm';

export const metadata = { title: 'Coba Cek Referensi' };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Demo" judul="Coba verifikasi referensi" desc="Tempel paragraf dengan sitasi; kami cek apakah setiap klaim benar didukung isi artikel." />
      <div className="container-x max-w-2xl py-12">
        <AlatForm kind="verifikasi-referensi" aksi="Verifikasi" kredit={0} fields={[
          { name: 'teks', label: 'Paragraf dengan sitasi', type: 'textarea', required: true, rows: 7, placeholder: 'Literasi digital terbukti meningkatkan kinerja guru (Wijaya, 2024). ...' },
          { name: 'ketat', label: 'Mode ketat', type: 'select', options: ['Aktif — semua klaim harus didukung', 'Longgar — klaim utama saja'] },
        ]} />
      </div>
    </>
  );
}
