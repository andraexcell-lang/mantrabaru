import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { CekPlagiasiForm, BatalkanCek } from '@/components/CekPlagiasiForm';
import { TURNITIN_INFO } from '@/lib/seed/akademik';
import { tanggal } from '@/lib/ui';
import { TOOLS } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Cek Plagiasi' };

const STATUS = {
  menunggu: 'badge-gold', diproses: 'badge-blue', selesai: 'badge-green', dibatalkan: 'badge-red', ditolak: 'badge-red',
};

export default async function TurnitinPage() {
  const user = await getCurrentUser();
  const db = getDb();
  const daftar = db.cekPlagiasi.filter((c) => c.userId === user.id && c.alat !== 'Drillbit');

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{TOOLS.turnitin.ikon} {TOOLS.turnitin.label}</p>
        <h1 className="h-title mt-1 text-2xl">Pemeriksaan Turnitin manual</h1>
        <p className="muted mt-1 text-sm">Dikerjakan tim kami, hasil ≤ 24 jam, laporan PDF resmi.</p>
      </div>

      <div className="mb-4 grid gap-2 sm:grid-cols-4">
        {[['Biaya', `${TURNITIN_INFO.kredit} kredit`], ['Harga', `Rp ${TURNITIN_INFO.harga.toLocaleString('id-ID')}`], ['SLA', TURNITIN_INFO.sla], ['Simpan', `${TURNITIN_INFO.simpanHari} hari`]].map(([l, v]) => (
          <div key={l} className="card p-3"><p className="muted text-[11px]">{l}</p><p className="text-sm font-semibold">{v}</p></div>
        ))}
      </div>

      <CekPlagiasiForm alat="Turnitin" kredit={TURNITIN_INFO.kredit} maksMb={TURNITIN_INFO.maksMb} />

      <div className="card-pad mt-4">
        <h2 className="h-title text-base">Syarat berkas</h2>
        <ul className="muted mt-2 list-disc space-y-1 pl-5 text-xs">{TURNITIN_INFO.syarat.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>

      <div className="mt-6">
        <h2 className="h-title mb-2 text-base">Riwayat pemeriksaan</h2>
        <div className="space-y-2">
          {daftar.map((c) => (
            <div key={c.id} className="card flex flex-wrap items-center justify-between gap-3 p-3">
              <div>
                <p className="text-sm font-semibold">{c.nama}</p>
                <p className="muted text-xs">{c.ukuran} · diajukan {tanggal(c.dibuat, { jam: true })}</p>
              </div>
              <div className="flex items-center gap-2">
                {c.status === 'selesai' && <span className="h-title text-lg">{c.skor}%</span>}
                <span className={STATUS[c.status] || 'badge-gray'}>{c.status}</span>
                {c.status === 'selesai' && <a href={`/api/turnitin/${c.id}/laporan`} className="btn-ghost btn-sm">⬇ Laporan PDF</a>}
                {c.status === 'menunggu' && <BatalkanCek id={c.id} />}
              </div>
            </div>
          ))}
          {daftar.length === 0 && <p className="muted text-sm">Belum ada pemeriksaan.</p>}
        </div>
      </div>
    </div>
  );
}