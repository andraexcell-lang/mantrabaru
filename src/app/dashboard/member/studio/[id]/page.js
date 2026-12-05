import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import StudioEditor from '@/components/StudioEditor';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const db = getDb();
  const p = db.proyek.find((x) => x.id === id);
  return { title: p ? p.judul.slice(0, 50) : 'Studio' };
}

export default async function StudioProyekPage({ params }) {
  const { id } = await params;
  const user = await getCurrentUser();
  const db = getDb();
  const proyek = db.proyek.find((x) => x.id === id);
  if (!proyek || (user && proyek.userId !== user.id)) notFound();

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-4 flex items-center justify-between gap-2">
        <Link href="/dashboard/member/studio" className="muted text-xs">← Studio</Link>
        <div className="flex gap-1.5">
          <Link href={`/api/studio/${proyek.id}/docx`} className="btn-ghost btn-sm">Unduh DOCX</Link>
          <Link href="/dashboard/member/proyek" className="btn-ghost btn-sm">Kelola proyek</Link>
        </div>
      </div>
      <StudioEditor proyek={JSON.parse(JSON.stringify(proyek))} />
    </div>
  );
}