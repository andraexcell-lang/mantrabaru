import { bacaRekamanHalaman } from '@/lib/rekaman';
import AsistenCariAksi from '@/components/AsistenCariAksi';

export const metadata = { title: 'Cari Artikel Jurnal Gratis dengan AI' };
export const dynamic = 'force-dynamic';

// Halaman /asisten (pencari artikel jurnal) direkam dari live; aksinya dipasang
// AsistenCariAksi (jalur ke alat pencarian/kelayakan judul).
export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: bacaRekamanHalaman('asisten') }} />
      <AsistenCariAksi />
    </>
  );
}