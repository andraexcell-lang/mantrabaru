import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import WordEditor from '@/components/WordEditor';
import { bacaRekamanStudio } from '@/components/StudioLive';
import { BTN, BTN_OUT } from '@/lib/kelas.js';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Mode Word' };

export default async function StudioWordPage({ params }) {
  const { id } = await params;
  const user = await getCurrentUser();
  const db = getDb();
  const proyek = db.proyek.find((x) => x.id === id);
  if (proyek) {
    if (user && proyek.userId !== user.id) notFound();
    return <WordEditor proyek={[JSON.parse(JSON.stringify(proyek))]} />;
  }
  // Proyek contoh hasil rekaman tidak ada di basis data replika, jadi salinan Word-nya
  // belum bisa dibuka. Tautan "Buka naskah ini di editor Word" pada halaman Studio tetap
  // berfungsi (tidak 404) dengan memandu pengguna kembali ke Studio / proyeknya sendiri.
  if (bacaRekamanStudio(id)) {
    return (
      <div className="mx-auto max-w-2xl space-y-4 py-6">
        <h1 className="font-heading text-xl text-brand-dark">Mode Word</h1>
        <p className="text-sm text-muted-fg">
          Naskah ini adalah rekaman contoh dari Studio, jadi salinan Word-nya belum tersedia di sini.
          Buat proyek milikmu untuk memakai Mode Word.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href={`/dashboard/member/studio/${id}`} className={`${BTN} h-11 px-5 py-2`}>Kembali ke Studio</Link>
          <Link href="/dashboard/member/proyek" className={`${BTN_OUT} h-11 px-5 py-2`}>Proyek Saya</Link>
        </div>
      </div>
    );
  }
  notFound();
}
