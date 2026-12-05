import Link from 'next/link';
import { BLOG } from '@/lib/seed/konten.js';
import PageHero from '@/components/PageHero';
import { tanggal } from '@/lib/ui.js';

export const metadata = { title: 'Blog' };

export default function BlogPage() {
  const [utama, ...sisa] = BLOG;
  return (
    <>
      <PageHero eyebrow="Blog" judul="Catatan metodologi & publikasi" desc="Panduan praktis untuk skripsi, tesis, dan artikel jurnal." />
      <div className="container-x py-12">
        <Link href={`/blog/${utama.slug}`} className="card group block p-6 transition hover:shadow-lift">
          <span className="badge-blue">{utama.kategori}</span>
          <h2 className="h-title mt-3 text-2xl group-hover:text-brand-blue">{utama.judul}</h2>
          <p className="muted mt-2">{utama.ringkas}</p>
          <p className="muted mt-3 text-xs">{tanggal(utama.tanggal)}</p>
        </Link>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sisa.map((b) => (
            <Link key={b.slug} href={`/blog/${b.slug}`} className="card flex flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-lift">
              <span className="badge-gray w-fit">{b.kategori}</span>
              <h3 className="h-title mt-3 text-base">{b.judul}</h3>
              <p className="muted mt-2 flex-1">{b.ringkas}</p>
              <p className="muted mt-3 text-xs">{tanggal(b.tanggal)}</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
