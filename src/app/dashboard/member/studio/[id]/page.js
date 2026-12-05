import { notFound } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import StudioEditor from '@/components/StudioEditor';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  return { title: 'Studio' };
}

export default async function StudioProyekPage({ params }) {
  const { id } = await params;
  const user = await getCurrentUser();
  const db = getDb();
  const proyek = db.proyek.find((x) => x.id === id);
  if (!proyek || (user && proyek.userId !== user.id)) notFound();

  return <StudioEditor proyek={JSON.parse(JSON.stringify(proyek))} />;
}
