import Link from 'next/link';
import { TOOLS } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Buat Artikel Sinta' };

export default function ArtikelSintaPage() {
  const t = TOOLS['artikel-sinta'];
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{t.ikon} {t.label}</p>
          <h1 className="h-title mt-1 text-2xl">Buat Artikel Sinta</h1>
          <p className="muted mt-1 text-sm">Artikel siap submit ke jurnal terakreditasi Sinta.</p>
        </div>
        <Link href="/dashboard/member/artikel-sinta/baru" className="btn btn-primary whitespace-nowrap">Artikel Baru</Link>
      </div>

      <div className="card p-6 text-center">
        <p className="text-sm font-semibold">Belum ada artikel Sinta.</p>
        <p className="muted mt-1 text-sm">Ayo buat artikel pertamamu.</p>
        <div className="mt-4 flex justify-center">
          <Link href="/dashboard/member/artikel-sinta/baru" className="btn btn-primary">Buat Artikel</Link>
        </div>
      </div>
    </div>
  );
}
