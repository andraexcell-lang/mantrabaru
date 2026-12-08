import { bacaRekamanHalaman } from '@/lib/rekaman';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Grup Diskusi' };

// Isi <main> live direkam apa adanya ke public/rekaman/halaman/komunitas.html
// agar markup grup diskusi identik dengan live (konten chat berubah tiap hari).
export default function KomunitasPage() {
  const html = bacaRekamanHalaman('komunitas');
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
