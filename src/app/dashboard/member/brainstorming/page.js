import { getCurrentUser } from '@/lib/auth';
import BrainstormingLive from '@/components/BrainstormingLive';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Brainstorming Judul' };

export default async function BrainstormingPage() {
  const user = await getCurrentUser();
  return <BrainstormingLive bidang={user?.jurusan || ''} />;
}
