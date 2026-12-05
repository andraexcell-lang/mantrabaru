import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { JALUR_PEMBELAJARAN, EBOOK } from '@/lib/seed/akademik';
import { TOOLS } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Pembelajaran' };

export default async function PembelajaranPage() {
  const user = await getCurrentUser();
  const db = getDb();
  const selesai = new Set((db.pembelajaranSelesai || []).filter((x) => x.userId === user.id).map((x) => x.materi));
  const totalMateri = JALUR_PEMBELAJARAN.reduce((n, j) => n + j.jumlah, 0);

  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{TOOLS.pembelajaran.ikon} {TOOLS.pembelajaran.label}</p>
        <h1 className="h-title mt-1 text-2xl">Pusat pembelajaran</h1>
        <p className="muted mt-1 text-sm">{totalMateri} materi dalam {JALUR_PEMBELAJARAN.length} jalur, plus {EBOOK.length} ebook akademik. Semua gratis untuk anggota.</p>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {JALUR_PEMBELAJARAN.map((j) => {
          const materi = (j.bab || []).flatMap((b) => b.materi.map((m) => `${j.id}:${m}`));
          const sudah = materi.filter((m) => selesai.has(m)).length;
          const persen = materi.length ? Math.round((sudah / materi.length) * 100) : 0;
          return (
            <section key={j.id} className="card card-pad">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="h-title text-base">{j.label}</h2>
                  <p className="muted mt-1 text-xs">{j.deskripsi}</p>
                </div>
                <span className="badge badge-blue shrink-0">{j.jumlah} materi</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full bg-brand-blue" style={{ width: `${persen}%` }} />
              </div>
              <p className="muted mt-1 text-[11px]">{sudah}/{materi.length} materi ditandai selesai di jalur ini</p>
              <ul className="mt-3 space-y-2 border-t border-line pt-3 text-sm">
                {j.bab.map((b) => (
                  <li key={b.nama}>
                    <p className="font-semibold text-[13px]">{b.nama}</p>
                    <p className="muted text-xs">{b.materi.join(' · ')}</p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <div className="mb-8">
        <h2 className="h-title mb-3 text-lg">Ebook akademik</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EBOOK.map((e) => (
            <article key={e.id} className="card flex flex-col overflow-hidden">
              <div className="flex h-24 items-end p-4 text-white" style={{ background: `linear-gradient(135deg, ${e.warna}, ${e.warna}bb)` }}>
                <p className="text-sm font-semibold leading-5">{e.judul}</p>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="muted text-xs">{e.bab} bab · {e.halaman} halaman · {e.ukuran}</p>
                <div className="mt-auto flex items-center gap-2 pt-3">
                  <a href={`/api/pembelajaran/ebook-asli?id=${encodeURIComponent(e.id)}`} className="btn-primary btn-sm">⬇ Unduh</a>
                  <span className="badge badge-green">Gratis</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <section className="card card-pad">
        <h2 className="h-title text-base">Cara memakai pembelajaran</h2>
        <ol className="muted mt-2 list-decimal space-y-1 pl-5 text-sm">
          <li>Pilih jalur sesuai jenjang (S1, S2, S3) atau tujuan (jurnal, metode).</li>
          <li>Baca materi berurutan; tandai selesai setelah dipraktikkan di Studio.</li>
          <li>Butuh bantuan kontekstual? Buka Tanya Dosen AI atau AI Mantra Riset.</li>
          <li>Unduh ebook sebagai PDF untuk dibaca offline.</li>
        </ol>
        <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
          <Link href="/dashboard/member/tuton" className="btn-secondary btn-sm">Tuton UT</Link>
          <Link href="/dashboard/member/impor" className="btn-secondary btn-sm">Impor Referensi</Link>
          <Link href="/dashboard/member/asisten" className="btn-secondary btn-sm">Tanya Dosen AI</Link>
        </div>
      </section>
    </div>
  );
}