import Link from 'next/link';
import CobaWizard from '@/components/CobaWizard';

export const metadata = { title: 'Studio Skripsi — coba gratis' };

// Live memakai satu rute /coba/skripsi untuk semua jenjang: ?jenis=skripsi|tesis|disertasi.
// (/coba/tesis dan /coba/disertasi tidak ada di live -> 404, jadi tidak dibuat sebagai rute.)
const LABEL = { skripsi: 'Skripsi', tesis: 'Tesis', disertasi: 'Disertasi' };

export default async function Page({ searchParams }) {
  const sp = (await searchParams) || {};
  const jenis = Object.prototype.hasOwnProperty.call(LABEL, sp.jenis) ? sp.jenis : 'skripsi';
  return (
    <>
      <section className="hero-grid border-b border-line">
        <div className="container-x py-10 sm:py-14">
          <Link href="/coba" className="muted text-xs">← Pilih alat lain</Link>
          <h1 className="h-title mt-3 text-3xl sm:text-4xl">Studio {LABEL[jenis]} — coba gratis</h1>
          <p className="muted mt-3 max-w-2xl">
            Isi judul dan data penelitianmu. AI langsung menyusun Bab I—lengkap dengan referensi jurnal nyata,
            sitasi yang bisa diklik, dan halaman depan skripsi. Tanpa login.
          </p>
        </div>
      </section>
      <div className="container-x max-w-3xl py-12">
        <CobaWizard jenis={jenis} />
      </div>
    </>
  );
}
