import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOG } from '@/lib/seed/konten.js';
import { tanggal } from '@/lib/ui.js';

export function generateStaticParams() {
  return BLOG.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const b = BLOG.find((x) => x.slug === slug);
  return { title: b ? b.judul : 'Artikel' };
}

export default async function BlogDetail({ params }) {
  const { slug } = await params;
  const b = BLOG.find((x) => x.slug === slug);
  if (!b) notFound();
  const lain = BLOG.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <article className="container-x max-w-3xl py-12">
      <Link href="/blog" className="muted text-sm hover:text-brand-blue">← Kembali ke blog</Link>
      <span className="badge-blue mt-4 w-fit">{b.kategori}</span>
      <h1 className="h-title mt-3 text-3xl sm:text-4xl">{b.judul}</h1>
      <p className="muted mt-2 text-sm">{tanggal(b.tanggal)} · {b.kategori}</p>
      <div className="prose-naskah mt-8 max-w-none">
        <p className="text-lg leading-8"><strong>{b.ringkas}</strong></p>
        <h2>Mengapa ini penting</h2>
        <p>Banyak mahasiswa terjebak pada langkah pertama: memilih arah yang tidak dapat dijawab oleh data yang tersedia. Akibatnya, revisi menumpuk di bab metodologi dan hasil.</p>
        <h2>Langkah praktis</h2>
        <ol>
          <li>Identifikasi fenomena, bukan langsung judul.</li>
          <li>Tentukan variabel atau fokus yang dapat diukur/diamati.</li>
          <li>Petakan penelitian terdahulu dan cari celahnya.</li>
          <li>Rumuskan satu pertanyaan penelitian utama.</li>
          <li>Uji kelayakan judul sebelum menulis proposal.</li>
        </ol>
        <h2>Kesalahan umum</h2>
        <ul>
          <li>Judul terlalu luas tanpa lokus dan periode.</li>
          <li>Mengandalkan satu teori tanpa sintesis.</li>
          <li>Sitasi diisi tanpa membaca isi artikel.</li>
        </ul>
        <p>Gunakan alat Kelayakan Judul dan Verifikasi Referensi di Mantra Riset untuk memeriksa dua hal terakhir sebelum Anda menyerahkan draf ke pembimbing.</p>
      </div>
      <div className="mt-10 border-t border-line pt-8">
        <h2 className="h-title mb-4 text-xl">Baca juga</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {lain.map((x) => (
            <Link key={x.slug} href={`/blog/${x.slug}`} className="card p-4 transition hover:shadow-lift">
              <span className="badge-gray">{x.kategori}</span>
              <p className="h-title mt-2 text-sm">{x.judul}</p>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
