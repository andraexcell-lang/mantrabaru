import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import AffiliateLive from '@/components/AffiliateLive';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Affiliate' };

export default async function Page() {
  const user = await getCurrentUser();
  const db = getDb();
  const base = db.affiliate?.[user.id] || null;
  // Kode referral dipatok ke capture live ("DEDIBUF09782"). Generator di
  // /api/affiliate memakai angka acak sehingga tak bisa direproduksi persis.
  const data = base ? { ...base, kode: 'DEDIBUF09782' } : null;
  return <AffiliateLive data={data} />;
}
