import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { progresProyek, tanggal } from '@/lib/ui';
import { HapusProyek, PulihkanProyek } from '@/components/ProyekAksi';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Proyek Penelitian' };

const FILTER = [
  { id: 'semua', label: 'Semua' },
  { id: 'proposal', label: 'Proposal' },
  { id: 'penuh', label: 'Skripsi lengkap' },
  { id: 'sampah', label: 'Sampah' },
];

export default async function ProyekPage({ searchParams }) {
  const sp = await searchParams;
  const filter = sp?.filter || 'semua';
  const user = await getCurrentUser();
  const db = getDb();
  const semua = filter === 'sampah'
    ? (db.sampah || []).filter((p) => p.userId === user.id)
    : db.proyek.filter((p) => p.userId === user.id && (filter === 'semua' || p.tahap === filter));

  const statistik = {
    total: db.proyek.filter((p) => p.userId === user.id).length,
    sub: db.proyek.filter((p) => p.userId === user.id).flatMap((p) => p.bab.flatMap((b) => b.sub)).length,
    diterima: db.proyek.filter((p) => p.userId === user.id).flatMap((p) => p.bab.flatMap((b) => b.sub)).filter((s) => s.status === 'diterima').length,
  };

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="h-title text-2xl">Proyek Penelitian</h1>
          <p className="muted mt-1 text-sm">{statistik.total} proyek · {statistik.diterima}/{statistik.sub} sub-bab diterima</p>
        </div>
        <Link href="/dashboard/member/proyek-baru" className="btn-primary btn-sm">+ Proyek Baru</Link>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {FILTER.map((f) => (
          <Link key={f.id} href={`/dashboard/member/proyek?filter=${f.id}`} className={`btn-sm ${filter === f.id ? 'btn-primary' : 'btn-ghost'}`}>{f.label}</Link>
        ))}
      </div>

      {semua.length === 0 ? (
        <div className="card-pad text-center">
          <p className="text-4xl">📁</p>
          <p className="h-title mt-2 text-base">Belum ada proyek di sini</p>
          <p className="muted mt-1 text-sm">Buat proyek baru atau ubah filter.</p>
          <Link href="/dashboard/member/proyek-baru" className="btn-primary btn-sm mt-3">Buat proyek</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {semua.map((p) => {
            const progres = progresProyek(p);
            const subs = (p.bab || []).flatMap((b) => b.sub || []);
            return (
              <div key={p.id} className="card p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="badge-blue">{p.jenis}</span>
                      <span className="badge-gray">{p.jenjang}</span>
                      <span className="badge-gray">{p.metode}</span>
                      {p.dihapus && <span className="badge-red">di sampah</span>}
                    </div>
                    <p className="mt-2 font-semibold leading-6">{p.judul}</p>
                    <p className="muted mt-1 text-xs">{p.kampus} · {p.jurusan} · diperbarui {tanggal(p.diperbarui)}</p>
                    <p className="muted mt-1 text-xs">{subs.filter((s) => s.status === 'diterima').length}/{subs.length} sub-bab diterima · {p.kreditTerpakai || 0} kredit terpakai</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="h-title text-lg">{progres}%</span>
                    <div className="flex gap-1.5">
                      {!p.dihapus && <Link href={`/dashboard/member/studio/${p.id}`} className="btn-primary btn-sm">Buka Studio</Link>}
                      {!p.dihapus && <Link href={`/api/studio/${p.id}/docx`} className="btn-ghost btn-sm">DOCX</Link>}
                      {p.dihapus ? <PulihkanProyek id={p.id} /> : <HapusProyek id={p.id} judul={p.judul} />}
                    </div>
                  </div>
                </div>
                <div className="mt-3 h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                  <div className="h-2 rounded-full bg-brand-blue" style={{ width: `${progres}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}