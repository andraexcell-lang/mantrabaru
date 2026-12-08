import { notFound } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import StudioEditor from '@/components/StudioEditor';
import StudioLive, { bacaRekamanStudio } from '@/components/StudioLive';
import { konfigDari, aiSiap, alasanBelumSiap } from '@/lib/ai-provider';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  return { title: 'Studio' };
}

export default async function StudioProyekPage({ params }) {
  const { id } = await params;
  const user = await getCurrentUser();
  const db = getDb();
  const proyek = db.proyek.find((x) => x.id === id);
  if (proyek && user && proyek.userId !== user.id) notFound();

  // Naskah yang sudah terekam dari live ditampilkan apa adanya (tampilan sama persis).
  const rekaman = bacaRekamanStudio(id);
  if (rekaman) return <StudioLive id={id} html={rekaman} />;

  if (!proyek) notFound();
  const konfig = konfigDari(db);
  return (
    <StudioEditor
      proyek={JSON.parse(JSON.stringify(proyek))}
      aiAktif={aiSiap(konfig)}
      aiAlasan={alasanBelumSiap(konfig)}
    />
  );
}
