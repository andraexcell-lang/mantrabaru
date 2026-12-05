import PageHero from '@/components/PageHero';
import CobaWizard from '@/components/CobaWizard';

export const metadata = { title: 'Coba Disertasi Gratis' };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Demo" judul="Coba penyusunan disertasi" desc="Mode S3 dengan penekanan kontribusi teoretis dan orisinalitas." />
      <div className="container-x max-w-2xl py-12"><CobaWizard jenis="disertasi" /></div>
    </>
  );
}
