import { PANDUAN_SEKSI, KONTAK } from '@/lib/seed/konten.js';
import PageHero from '@/components/PageHero';
import Link from 'next/link';

export const metadata = { title: 'Panduan' };

export default function PanduanPage() {
  return (
    <>
      <PageHero eyebrow="Panduan" judul="Mulai dari sini" desc="Enam seksi singkat untuk membuat Anda produktif dalam 15 menit." />
      <div className="container-x py-12">
        <div className="mb-8 flex flex-wrap gap-2">
          {PANDUAN_SEKSI.map((s) => <a key={s.id} href={`#${s.id}`} className="chip hover:border-brand-blue hover:text-brand-blue">{s.judul}</a>)}
        </div>
        <div className="space-y-6">
          {PANDUAN_SEKSI.map((s) => (
            <section key={s.id} id={s.id} className="card-pad scroll-mt-24">
              <h2 className="h-title text-xl">{s.judul}</h2>
              <ol className="mt-4 space-y-2">
                {s.langkah.map((l, i) => (
                  <li key={l} className="flex gap-3 text-sm">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-light text-xs font-bold text-brand-blue dark:bg-blue-950">{i + 1}</span>
                    <span className="pt-0.5">{l}</span>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
        <div className="card-pad mt-8 text-center">
          <p className="muted">Butuh bantuan lebih lanjut? Tulis ke <strong>{KONTAK.email}</strong>.</p>
          <Link href="/dashboard/member/tutorial" className="btn-primary mt-4">Lihat tutorial video</Link>
        </div>
      </div>
    </>
  );
}
