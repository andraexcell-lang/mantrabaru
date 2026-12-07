import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import AffiliateLive from '@/components/AffiliateLive';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Affiliate' };

export default async function Page() {
  const user = await getCurrentUser();
  const db = getDb();
  const data = db.affiliate?.[user.id] || null;
  return <AffiliateLive data={data} />;
}
