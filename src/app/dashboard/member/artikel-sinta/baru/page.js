import { getCurrentUser } from '@/lib/auth';
import ArtikelSintaBaruForm from '@/components/ArtikelSintaBaruForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Buat Artikel Sinta' };

export default async function ArtikelSintaBaruPage() {
  const user = await getCurrentUser();
  return <ArtikelSintaBaruForm nama={user?.nama || ''} afiliasi={user?.universitas || ''} />;
}
