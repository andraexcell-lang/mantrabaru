import { bacaRekamanHalaman } from '@/lib/rekaman';
import CobaAksi from '@/components/CobaAksi';

export const metadata = { title: 'Coba Studio — Gratis' };
export const dynamic = 'force-dynamic';

// Form "coba gratis" direkam dari live; interaktivitasnya dipasang CobaAksi.
export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: bacaRekamanHalaman('coba-skripsi') }} />
      <CobaAksi />
    </>
  );
}