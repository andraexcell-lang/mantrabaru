import KelayakanLive from '@/components/KelayakanLive';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Kelayakan Judul' };

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div>
        <h1 className="font-heading text-xl text-brand-dark">Kelayakan Judul</h1>
        <p className="mt-1 text-sm text-muted-fg">Tulis judul penelitianmu — dapatkan skor kelayakan, kekuatan, celah penelitian yang bisa digarap, dan saran penajamannya. Gratis, tanpa kredit.</p>
      </div>
      <KelayakanLive />
    </div>
  );
}
