import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import DosenAiLive from '@/components/DosenAiLive';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Tanya Dosen AI' };

export default async function Page() {
  const user = await getCurrentUser();
  const judulProyek = user ? getDb().proyek.find((p) => p.userId === user.id)?.judul : '';
  return <DosenAiLive judul={judulProyek || ''} />;
}