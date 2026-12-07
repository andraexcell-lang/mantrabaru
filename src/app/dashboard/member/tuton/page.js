import { getCurrentUser } from '@/lib/auth';
import Ikon from '@/components/Ikon';
import TutonLive from '@/components/TutonLive';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Tuton UT' };

export default async function TutonPage() {
  const user = await getCurrentUser();
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <img src="/ut/logo.png" alt="" width="44" height="44" aria-hidden="true" className="shrink-0 object-contain" />
          <div>
            <h1 className="font-heading text-xl text-brand-dark">Tuton UT</h1>
            <p className="mt-0.5 text-sm text-muted-fg">Tugas &amp; Diskusi Tutorial Online Universitas Terbuka</p>
          </div>
        </div>
      </div>
      <ol className="grid gap-2 text-sm sm:grid-cols-3">
        <li className="rounded-lg border border-line bg-card p-3">
          <span className="text-xs font-bold text-brand-blue">Langkah {1}</span>
          <p className="mt-0.5 font-semibold text-brand-dark">Tempel lembar soal</p>
          <p className="text-xs text-muted-fg">Tugas atau Diskusi, apa adanya dari e-learning.</p>
        </li>
        <li className="rounded-lg border border-line bg-card p-3">
          <span className="text-xs font-bold text-brand-blue">Langkah {2}</span>
          <p className="mt-0.5 font-semibold text-brand-dark">Tulis jawaban</p>
          <p className="text-xs text-muted-fg">3 kredit per Tugas, 1 per Diskusi.</p>
        </li>
        <li className="rounded-lg border border-line bg-card p-3">
          <span className="text-xs font-bold text-brand-blue">Langkah {3}</span>
          <p className="mt-0.5 font-semibold text-brand-dark">Unduh BJT</p>
          <p className="text-xs text-muted-fg">Berkas Word bersampul resmi, satu per item.</p>
        </li>
      </ol>
      <TutonLive nama={user?.nama || ''} nim={user?.nim || ''} />
    </div>
  );
}
