import { getCurrentUser } from '@/lib/auth';
import CustomLive from '@/components/CustomLive';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Custom Skripsi' };

export default async function CustomPage() {
  const user = await getCurrentUser();
  return (
    <CustomLive
      user={{
        nama: user?.nama || '',
        nim: user?.nim || '',
        universitas: user?.universitas || '',
        jurusan: user?.jurusan || '',
        fakultas: user?.fakultas || '',
      }}
    />
  );
}
