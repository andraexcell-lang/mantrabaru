import PageHero from '@/components/PageHero';
import AlatForm from '@/components/AlatForm';

export const metadata = { title: 'Coba Artikel Scopus' };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Demo" judul="Coba susun artikel Scopus" desc="IMRAD internasional dengan dukungan SLR/PRISMA." />
      <div className="container-x max-w-2xl py-12">
        <AlatForm kind="artikel-scopus" aksi="Susun artikel" kredit={13} fields={[
          { name: 'judul', label: 'Judul artikel (Inggris)', type: 'text', required: true },
          { name: 'abstrak', label: 'Abstrak', type: 'textarea', required: true },
          { name: 'kuartil', label: 'Target kuartil', type: 'select', options: ['Q1', 'Q2', 'Q3', 'Q4'] },
          { name: 'protokol', label: 'Protokol SLR/PRISMA', type: 'select', options: ['Tidak', 'Ya — kata kunci ID+EN', 'Ya — kriteria inklusi/eksklusi'] },
        ]} catatan="Demo tanpa login — kredit tidak dipotong." />
      </div>
    </>
  );
}
