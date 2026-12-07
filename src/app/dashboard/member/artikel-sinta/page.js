import Link from 'next/link';
import Ikon from '@/components/Ikon';
import { BTN } from '@/lib/kelas.js';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Buat Artikel Sinta' };

export default function ArtikelSintaPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
            <span className="relative inline-block shrink-0" style={{ width: '34px', height: '34px' }} aria-hidden="true">
              <img src="/sinta/wayang.png" alt="" width="34" height="34" className="size-full rounded-full object-contain" />
            </span>
          </span>
          <div>
            <h1 className="text-xl font-heading text-brand-dark">Buat Artikel Sinta</h1>
            <p className="mt-1 text-sm text-muted-fg">Artikel siap submit ke jurnal terakreditasi Sinta.</p>
          </div>
        </div>
        <Link href="/dashboard/member/artikel-sinta/baru" className={`${BTN} h-11 px-5 py-2`}><Ikon nama="plus" className="size-4" /> Artikel Baru</Link>
      </div>
      <div className="rounded-card border-kotak border-line bg-card shadow-soft flex flex-col items-center gap-3 p-12 text-center">
        <span className="relative inline-block shrink-0" style={{ width: '40px', height: '40px' }} aria-hidden="true"><img src="/sinta/wayang.png" alt="" width="40" height="40" className="size-full rounded-full object-contain" /></span>
        <p className="text-sm text-muted-fg">Belum ada artikel Sinta. Ayo buat artikel pertamamu.</p>
        <Link href="/dashboard/member/artikel-sinta/baru" className={`${BTN} h-11 px-5 py-2`}>Buat Artikel <Ikon nama="arrow-right" className="size-4" /></Link>
      </div>
    </div>
  );
}
