import PageHero from '@/components/PageHero';
import CobaWizard from '@/components/CobaWizard';

export const metadata = { title: 'Coba Tesis Gratis' };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Demo" judul="Coba penyusunan tesis" desc="Mode S2 dengan kedalaman teori dan standar kebaruan yang lebih tinggi." />
      <div className="container-x max-w-2xl py-12"><CobaWizard jenis="tesis" /></div>
    </>
  );
}
