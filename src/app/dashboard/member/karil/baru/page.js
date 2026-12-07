import { getCurrentUser } from '@/lib/auth';
import KarilBaruForm from '@/components/KarilBaruForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Buat Karil UT' };

export default async function KarilBaruPage() {
  const user = await getCurrentUser();
  return <KarilBaruForm nama={user?.nama || ''} afiliasi={user?.universitas || ''} />;
}
