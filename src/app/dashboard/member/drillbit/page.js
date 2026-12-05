import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { CekPlagiasiForm, BatalkanCek } from '@/components/CekPlagiasiForm';
import { DRILLBIT_INFO } from '@/lib/seed/akademik';
import { tanggal } from '@/lib/ui';
import { TOOLS } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Cek Drillbit' };

export default async function DrillbitPage() {
  const user = await getCurrentUser();
  const db = getDb();
  const daftar = db.cekPlagiasi.filter((c) => c.userId === user.id && c.alat === 'Drillbit');

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{TOOLS.drillbit.ikon} {TOOLS.drillbit.label}</p>
        <h1 className="h-title mt-1 text-2xl">Cek kemiripan dengan Drillbit</h1>
        <p className="muted mt-1 text-sm">{DRILLBIT_INFO.deskripsi} Hasil {DRILLBIT_INFO.sla}, maksimal {DRILLBIT_INFO.maksMb} MB.</p>
      </div>

      <CekPlagiasiForm alat="Drillbit" kredit={DRILLBIT_INFO.kredit} maksMb={DRILLBIT_INFO.maksMb} />

      <div className="mt-6">
        <h2 className="h-title mb-2 text-base">Riwayat Drillbit</h2>
        <div className="space-y-2">
          {daftar.map((c) => (
            <div key={c.id} className="card flex flex-wrap items-center justify-between gap-3 p-3">
              <div>
                <p className="text-sm font-semibold">{c.nama}</p>
                <p className="muted text-xs">{c.ukuran} · {tanggal(c.dibuat, { jam: true })}</p>
              </div>
              <div className="flex items-center gap-2">
                {c.status === 'selesai' && <span className="h-title text-lg">{c.skor}%</span>}
                <span className="badge-gray">{c.status}</span>
                {c.status === 'selesai' && <a href={`/api/turnitin/${c.id}/laporan`} className="btn-ghost btn-sm">⬇ Laporan</a>}
                {c.status === 'menunggu' && <BatalkanCek id={c.id} />}
              </div>
            </div>
          ))}
          {daftar.length === 0 && <p className="muted text-sm">Belum ada pemeriksaan Drillbit.</p>}
        </div>
      </div>
    </div>
  );
}