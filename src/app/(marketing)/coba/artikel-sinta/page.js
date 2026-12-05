import PageHero from '@/components/PageHero';
import AlatForm from '@/components/AlatForm';

export const metadata = { title: 'Coba Artikel SINTA' };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Demo" judul="Coba susun artikel SINTA" desc="Struktur IMRAD untuk jurnal nasional terakreditasi." />
      <div className="container-x max-w-2xl py-12">
        <AlatForm kind="artikel-sinta" aksi="Susun artikel" kredit={13} fields={[
          { name: 'judul', label: 'Judul artikel', type: 'text', required: true, placeholder: 'Pengaruh ... terhadap ...' },
          { name: 'abstrak', label: 'Abstrak penelitian', type: 'textarea', required: true },
          { name: 'jenis', label: 'Jenis', type: 'select', options: ['Penelitian empiris (IMRAD)', 'SLR / PRISMA'] },
          { name: 'issn', label: 'ISSN jurnal target', type: 'text', placeholder: 'mis. 2549-1234' },
        ]} catatan="Demo tanpa login — kredit tidak dipotong." />
      </div>
    </>
  );
}
