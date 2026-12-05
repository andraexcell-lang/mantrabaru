import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { KAMPUS_SLUG } from '@/lib/seed/akademik';
import { tanggal } from '@/lib/ui';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const k = KAMPUS_SLUG.find((x) => x.slug === slug);
  return { title: k ? `Pedoman ${k.nama}` : 'Pedoman Kampus' };
}

export default async function PedomanDetailPage({ params }) {
  const { slug } = await params;
  const kampus = KAMPUS_SLUG.find((x) => x.slug === slug);
  if (!kampus) notFound();

  const user = await getCurrentUser();
  const db = getDb();
  const tersimpan = (db.pedoman || []).find((p) => p.userId === user.id && p.slug === slug);
  const f = kampus.format;

  const baris = [
    ['Font & ukuran', f.font],
    ['Spasi baris', String(f.spasi)],
    ['Margin', f.margin],
    ['Gaya sitasi', f.sitasi],
    ['Penomoran', f.penomoran],
    ['Nomor halaman', 'angka kanan atas'],
    ['Kertas', 'A4 70–80 gsm'],
    ['Abstrak', '150–250 kata, 3–5 kata kunci'],
    ['Daftar pustaka', 'minimal 20 rujukan, 80% terbitan 10 tahun terakhir'],
    ['Turnitin', 'maksimal 30% (khusus karya ilmiah)'],
  ];

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/dashboard/member/pedoman-kampus" className="text-sm font-semibold text-brand-blue">← Semua pedoman</Link>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="h-title text-2xl">{kampus.nama}</h1>
          <p className="muted text-sm">{kampus.kota} · format resmi naskah</p>
        </div>
        <span className={`badge ${tersimpan ? 'badge-green' : 'badge-gray'}`}>{tersimpan ? 'Tersimpan' : 'Belum disimpan'}</span>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {baris.map(([label, nilai]) => (
          <div key={label} className="card p-3">
            <p className="muted text-xs uppercase tracking-wide">{label}</p>
            <p className="mt-0.5 text-sm font-semibold">{nilai}</p>
          </div>
        ))}
      </div>

      <section className="card card-pad mt-5">
        <h2 className="h-title text-base">Struktur naskah</h2>
        <ol className="muted mt-2 list-decimal space-y-1 pl-5 text-sm">
          <li>Halaman judul & lembar pengesahan</li>
          <li>Abstrak (Indonesia dan/atau Inggris)</li>
          <li>Kata pengantar & daftar isi</li>
          <li>Bab I Pendahuluan · Bab II Kajian Teori · Bab III Metode</li>
          <li>Bab IV Hasil & Pembahasan · Bab V Penutup</li>
          <li>Daftar pustaka & lampiran</li>
        </ol>
      </section>

      {tersimpan && (
        <section className="card card-pad mt-4">
          <h2 className="h-title text-base">Pedoman tersimpan</h2>
          <p className="muted mt-1 text-sm">{tersimpan.sumber} · {tersimpan.ukuran} · diunggah {tanggal(tersimpan.dibuat)}</p>
          <p className="muted mt-1 text-xs">{tersimpan.catatan}</p>
        </section>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        <Link href="/dashboard/member/proyek-baru" className="btn-primary">Mulai proyek dengan format ini</Link>
        <Link href="/dashboard/member/rapihkan" className="btn-ghost">Rapihkan dokumen lama</Link>
      </div>
    </div>
  );
}