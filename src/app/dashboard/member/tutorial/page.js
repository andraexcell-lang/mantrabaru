import Link from 'next/link';
import Ikon from '@/components/Ikon';
import { KARTU } from '@/lib/kelas.js';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Video Tutorial' };

const NAV_AKTIF = 'inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 font-semibold bg-brand-blue text-white';
const NAV_IDLE = 'inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 font-semibold text-muted-fg hover:text-brand-dark';

const VIDEO = [
  { id: 'f125tDq4HVs', judul: 'TUTORIAL MANTRA RISET' },
  { id: '_pnG73sFzeU', judul: 'CARA MENCARI JUDUL SKRIPSI/TESIS/DISERTASI/ARTIKEL' },
  { id: 'PFT_cqrSWW8', judul: 'TUTORIAL MENCARI ARTIKEL' },
  { id: 'O_p3zaeUPyc', judul: 'TUTORIAL PENGERJAAN SKRIPSI/TESIS/DISERTASI KUANTITATIF', catatan: '*Berlaku untuk semua metode' },
  { id: 'rOFOYPXs1OE', judul: 'TUTORIAL PENGERJAAN ARTIKEL SINTA DAN SCOPUS' },
  { id: 'Qgl60DnGRtw', judul: 'TUTORIAL MENAMBAH DAN MENCARI SITASI' },
];

export default function TutorialPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <nav aria-label="Tutorial" className="inline-flex max-w-full rounded-lg border border-line-kuat bg-card p-1 text-sm">
        <Link aria-current="page" className={NAV_AKTIF} href="/dashboard/member/tutorial"><Ikon nama="circle-play" className="size-4" /> Video Tutorial</Link>
        <Link className={NAV_IDLE} href="/dashboard/member/pembelajaran"><Ikon nama="book-open" className="size-4" /> Pembelajaran &amp; Ebook</Link>
      </nav>
      <div>
        <h1 className="text-xl font-heading text-brand-dark">Video Tutorial</h1>
        <p className="mt-1 text-sm text-muted-fg">Panduan memakai Mantra — dari membuat judul sampai ekspor Word.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {VIDEO.map((v) => (
          <div key={v.id} className={`${KARTU} overflow-hidden p-0`}>
            <div className="relative aspect-video w-full bg-black">
              <iframe className="absolute inset-0 size-full" src={`https://www.youtube.com/embed/${v.id}`} title={v.judul} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            </div>
            <div className="space-y-1.5 p-4">
              <h3 className="font-heading text-brand-dark">{v.judul}</h3>
              {v.catatan && <p className="text-sm text-muted-fg">{v.catatan}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
