import Link from 'next/link';
import Ikon from '@/components/Ikon';
import { BTN } from '@/lib/kelas.js';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Buat Artikel Scopus' };

export default function ArtikelScopusPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue"><Ikon nama="globe" className="size-6" /></span>
          <div>
            <h1 className="text-xl font-heading text-brand-dark">Buat Artikel Scopus</h1>
            <p className="mt-1 text-sm text-muted-fg">Artikel berbahasa Inggris siap submit ke jurnal terindeks Scopus (Q1–Q4).</p>
          </div>
        </div>
        <Link href="/dashboard/member/artikel-sinta/baru?scopus=1" className={`${BTN} h-11 px-5 py-2`}><Ikon nama="plus" className="size-4" /> Artikel Baru</Link>
      </div>
      <div className="rounded-card border-kotak border-line bg-card shadow-soft flex flex-col items-center gap-3 p-12 text-center">
        <Ikon nama="globe" className="size-8 text-muted" />
        <p className="text-sm text-muted-fg">Belum ada artikel Scopus. Ayo buat artikel pertamamu.</p>
        <Link href="/dashboard/member/artikel-sinta/baru?scopus=1" className={`${BTN} h-11 px-5 py-2`}>Buat Artikel <Ikon nama="arrow-right" className="size-4" /></Link>
      </div>
    </div>
  );
}
