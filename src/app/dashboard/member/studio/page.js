import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { progresProyek, tanggal } from '@/lib/ui';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Studio' };

export default async function StudioPage() {
  const user = await getCurrentUser();
  const db = getDb();
  const proyek = db.proyek.filter((p) => p.userId === user.id);
  const terakhir = proyek[0];

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="h-title text-2xl">Studio Naskah</h1>
      <p className="muted mt-1 text-sm">Ruang kerja penyusunan per sub-bab: generate, sunting, terima, ekspor DOCX.</p>

      {terakhir && (
        <Link href={`/dashboard/member/studio/${terakhir.id}`} className="card mt-5 block overflow-hidden p-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface p-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">Lanjutkan yang terakhir</p>
              <p className="mt-1 font-semibold">{terakhir.judul}</p>
            </div>
            <span className="btn-primary btn-sm">Buka editor</span>
          </div>
          <div className="grid gap-3 p-5 sm:grid-cols-3">
            {terakhir.bab.slice(0, 3).map((b) => (
              <div key={b.id} className="rounded-xl border border-line p-3">
                <p className="text-xs font-semibold text-slate-500">BAB {b.nomor}</p>
                <p className="text-sm font-semibold">{b.judul}</p>
                <p className="muted mt-1 text-xs">{b.sub.filter((s) => s.status === 'diterima').length}/{b.sub.length} sub diterima</p>
              </div>
            ))}
          </div>
        </Link>
      )}

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {proyek.map((p) => (
          <Link key={p.id} href={`/dashboard/member/studio/${p.id}`} className="card lift p-4">
            <div className="flex items-start justify-between">
              <span className="badge-blue">{p.jenis} {p.jenjang}</span>
              <span className="muted text-xs">{progresProyek(p)}%</span>
            </div>
            <p className="mt-2 text-sm font-semibold leading-6">{p.judul}</p>
            <p className="muted mt-1 text-xs">{tanggal(p.diperbarui)} · {p.setelan?.font}</p>
          </Link>
        ))}
        <Link href="/dashboard/member/proyek-baru" className="card flex items-center justify-center p-6 text-sm font-semibold text-brand-blue">
          + Proyek baru
        </Link>
      </div>

      <div className="card-pad mt-6 text-sm">
        <h2 className="h-title text-base">Cara kerja Studio</h2>
        <ol className="muted mt-2 list-decimal space-y-1 pl-5 text-xs">
          <li>Pilih sub-bab di panel kiri, lalu klik <strong>Generate</strong> untuk membuat draf berbasis struktur proyek.</li>
          <li>Sunting langsung di editor; gunakan tombol format untuk judul, tebal, dan miring.</li>
          <li>Tandai <strong>Terima</strong> bila sudah disetujui pembimbing.</li>
          <li>Ekspor seluruh naskah ke DOCX dengan format kampus Anda.</li>
        </ol>
        <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
          <Link href="/dashboard/member/impor" className="btn-secondary btn-sm">Impor Referensi (DOI/BibTeX/RIS)</Link>
          <Link href="/dashboard/member/verifikasi-referensi" className="btn-secondary btn-sm">Verifikasi Referensi</Link>
          <Link href="/dashboard/member/turnitin" className="btn-secondary btn-sm">Cek Plagiasi</Link>
        </div>
      </div>
    </div>
  );
}