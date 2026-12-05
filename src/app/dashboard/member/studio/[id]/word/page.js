import { notFound } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import WordEditor from '@/components/WordEditor';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Mode Word' };

export default async function StudioWordPage({ params }) {
  const { id } = await params;
  const user = await getCurrentUser();
  const db = getDb();
  const proyek = db.proyek.find((x) => x.id === id);
  if (!proyek || (user && proyek.userId !== user.id)) notFound();
  return <WordEditor proyek={[JSON.parse(JSON.stringify(proyek))]} />;
}
