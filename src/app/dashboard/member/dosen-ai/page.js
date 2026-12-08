import DosenAiLive from '@/components/DosenAiLive';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Tanya Dosen AI' };

// Judul dipatok ke capture live (halaman mirror, bukan dari db): proyek yang
// ditampilkan Dosen AI di live adalah proyek Medan, bukan proyek pertama di db.
const JUDUL_DEMO =
  'Pengaruh Motivasi Kerja dan Budaya Organisasi terhadap Kinerja Pegawai Dinas Pendidikan Kota Medan';

export default async function Page() {
  return <DosenAiLive judul={JUDUL_DEMO} />;
}
