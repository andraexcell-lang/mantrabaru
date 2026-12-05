import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { KAMPUS_SLUG } from '@/lib/seed/akademik';
import { KAMPUS_LIVE } from '@/lib/seed/kampus-live';

export const dynamic = 'force-dynamic';

const norm = (s = '') => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Kampus menurut daftar live (slug pendek, mis. unpam/ut/uny). */
function kampusLive(slug) {
  return KAMPUS_LIVE.find((k) => k.slug === slug);
}
/** Padanan entri format lokal (KAMPUS_SLUG) berdasarkan nama. */
function formatLokal(nama) {
  const n = norm(nama);
  return KAMPUS_SLUG.find((x) => norm(x.nama) === n) || KAMPUS_SLUG.find((x) => n && (norm(x.nama).includes(n) || n.includes(norm(x.nama))));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const k = kampusLive(slug);
  return { title: k ? `Pedoman ${k.nama}` : 'Pedoman Kampus' };
}

export default async function PedomanDetailPage({ params }) {
  const { slug } = await params;
  const kampus = kampusLive(slug);
  if (!kampus) notFound();

  const user = await getCurrentUser();
  const db = getDb();
  const lokal = formatLokal(kampus.nama);
  const tersimpan = (db.pedoman || []).find((p) => p.userId === user?.id && (p.slug === slug || (lokal && p.slug === lokal.slug)));

  const f = lokal?.format || { font: 'Times New Roman 12', spasi: 1.5, margin: '4-3-3-3 cm', sitasi: 'APA 7', penomoran: '1.1 / 1.1.1' };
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
  const bab = lokal?.bab || [
    { judul: 'BAB I PENDAHULUAN', sub: ['Latar Belakang', 'Rumusan Masalah', 'Tujuan Penelitian', 'Manfaat Penelitian'] },
    { judul: 'BAB II TINJAUAN PUSTAKA', sub: ['Landasan Teori', 'Penelitian Terdahulu', 'Kerangka Berpikir', 'Hipotesis'] },
    { judul: 'BAB III METODE PENELITIAN', sub: ['Jenis Penelitian', 'Populasi & Sampel', 'Teknik Analisis Data'] },
    { judul: 'BAB IV HASIL DAN PEMBAHASAN', sub: ['Deskripsi Data', 'Uji Hipotesis', 'Pembahasan'] },
    { judul: 'BAB V PENUTUP', sub: ['Kesimpulan', 'Saran'] },
  ];

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/dashboard/member/pedoman-kampus" className="text-sm font-semibold text-brand-blue">← Semua pedoman</Link>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="h-title text-2xl">{kampus.nama}</h1>
          <p className="muted mt-0.5 text-sm">{kampus.kota} · {kampus.tersedia || lokal ? 'Pedoman tersedia' : 'Pedoman belum tersedia'}</p>
        </div>
        <Link href={`/dashboard/member/proyek-baru?kampus=${encodeURIComponent(kampus.nama)}`} className="btn-primary btn-sm">Buat proyek dari pedoman ini</Link>
      </div>

      {tersimpan && <p className="mt-3 rounded-xl border border-line bg-surface p-3 text-xs">Tersimpan: {tersimpan.sumber} · {tersimpan.ukuran}</p>}

      <section className="mt-6">
        <h2 className="h-title mb-2 text-base">Format penulisan</h2>
        <table className="table-basic"><tbody>{baris.map(([k, v]) => (<tr key={k}><td className="font-semibold">{k}</td><td>{v}</td></tr>))}</tbody></table>
      </section>

      <section className="mt-6">
        <h2 className="h-title mb-2 text-base">Struktur bab</h2>
        <div className="space-y-3">
          {bab.map((b) => (
            <div key={b.judul} className="card p-3">
              <p className="text-sm font-semibold">{b.judul}</p>
              <ul className="muted mt-1 list-disc pl-5 text-xs">{(b.sub || []).map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
