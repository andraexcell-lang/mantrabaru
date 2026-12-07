import { bacaRekamanHalaman } from '@/lib/rekaman';
import ImporAksi from '@/components/ImporAksi';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Impor Skripsi' };

// Halaman Impor Skripsi direkam dari live apa adanya; ImporAksi menambahkan
// interaktivitas (chip jenis/metode, unggah berkas, tombol Analisis File).
export default function ImporPage() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: bacaRekamanHalaman('impor') }} />
      <ImporAksi />
    </>
  );
}