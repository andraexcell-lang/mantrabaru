import { bacaRekamanHalaman } from '@/lib/rekaman';

export const metadata = { title: 'Mulai Gratis' };
export const dynamic = 'force-dynamic';

// Halaman /coba direkam dari live (header minimal + 6 kartu alat), tampil apa adanya.
export default function Page() {
  return <div dangerouslySetInnerHTML={{ __html: bacaRekamanHalaman('coba') }} />;
}