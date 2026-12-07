import { bacaRekamanHalaman } from '@/lib/rekaman';
import ResetAksi from '@/components/ResetAksi';

export const metadata = { title: 'Atur Ulang Kata Sandi' };
export const dynamic = 'force-dynamic';

// /reset-password direkam dari live dalam dua keadaan:
//  - tanpa ?token  -> kartu "Tautan tidak valid"
//  - dengan token  -> form kata sandi baru (dijalankan ResetAksi)
export default async function Page({ searchParams }) {
  const sp = (await searchParams) || {};
  const token = typeof sp.token === 'string' ? sp.token : '';
  if (token) {
    return (
      <>
        <div dangerouslySetInnerHTML={{ __html: bacaRekamanHalaman('reset-password-form') }} />
        <ResetAksi token={token} />
      </>
    );
  }
  return <div dangerouslySetInnerHTML={{ __html: bacaRekamanHalaman('reset-password') }} />;
}