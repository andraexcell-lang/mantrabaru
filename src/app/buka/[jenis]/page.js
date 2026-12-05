import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Buka' };

const TUJUAN = {
  grup: '/dashboard/member/komunitas',
  proyek: '/dashboard/member/proyek',
  affiliate: '/dashboard/member/affiliate',
  jurnal: '/dashboard/member/citation',
  kredit: '/dashboard/member/kredit',
  billing: '/dashboard/member/billing',
  studio: '/dashboard/member/studio',
};

export default async function BukaPage({ params, searchParams }) {
  const { jenis } = await params;
  const sp = await searchParams;
  const user = await getCurrentUser();
  if (!user) redirect(`/login?callbackUrl=${encodeURIComponent(`/buka/${jenis}`)}`);

  if (jenis !== 'bagikan' && TUJUAN[jenis]) redirect(TUJUAN[jenis]);

  const judul = sp.title || '';
  const teks = sp.text || '';
  const url = sp.url || '';
  const adaIsi = !!(judul || teks || url);

  return (
    <div className="mx-auto w-full max-w-lg px-4 py-10">
      <div className="card card-pad">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">Bagikan ke Mantra Riset</p>
        <h1 className="h-title mt-1 text-xl">Konten yang dibagikan</h1>
        {!adaIsi && (
          <p className="muted mt-2 text-sm">
            Tidak ada konten. Gunakan menu “Bagikan” dari aplikasi lain, atau buka pintasan grup, proyek, affiliate, atau jurnal.
          </p>
        )}
        {adaIsi && (
          <div className="mt-3 space-y-2">
            {judul && <p className="text-sm font-semibold">{judul}</p>}
            {teks && <p className="rounded-xl border border-line bg-surface p-3 text-sm">{teks}</p>}
            {url && (
              <a href={url} target="_blank" rel="noreferrer noopener" className="block truncate text-sm text-brand-blue underline">{url}</a>
            )}
          </div>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href={`/dashboard/member/asisten${teks ? `?awal=${encodeURIComponent(teks.slice(0, 400))}` : ''}`} className="btn-primary btn-sm">Tanya AI tentang ini</Link>
          <Link href={`/dashboard/member/citation${judul ? `?q=${encodeURIComponent(judul)}` : ''}`} className="btn-ghost btn-sm">Cari referensi terkait</Link>
          <Link href="/dashboard/member" className="btn-ghost btn-sm">Ke dasbor</Link>
        </div>
      </div>
    </div>
  );
}