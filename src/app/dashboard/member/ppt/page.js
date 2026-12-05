import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import PptForm from '@/components/PptForm';
import HapusPpt from '@/components/HapusPpt';
import { tanggal } from '@/lib/ui';
import { TEMA_PPT } from '@/lib/seed/akademik';
import { TOOLS } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Generate PPT' };

export default async function PptPage() {
  const user = await getCurrentUser();
  const db = getDb();
  const proyek = db.proyek.filter((p) => p.userId === user.id);
  const riwayat = db.pptHistory.filter((p) => p.userId === user.id);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{TOOLS.ppt.ikon} {TOOLS.ppt.label}</p>
        <h1 className="h-title mt-1 text-2xl">Presentasi sidang otomatis</h1>
        <p className="muted mt-1 text-sm">{TEMA_PPT.length} tema, ekspor .pptx siap edit. 6 kredit per presentasi.</p>
      </div>

      <PptForm proyek={proyek} />

      <div className="mt-6">
        <h2 className="h-title mb-2 text-base">Riwayat presentasi</h2>
        <div className="space-y-2">
          {riwayat.map((p) => (
            <div key={p.id} className="card flex flex-wrap items-center justify-between gap-3 p-3">
              <div>
                <p className="text-sm font-semibold">{p.judul}</p>
                <p className="muted text-xs">{p.jenis} · tema {p.tema} · {p.slide} slide · {tanggal(p.dibuat)}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <a href={`/api/ppt/${p.id}/pptx`} className="btn-primary btn-sm">⬇ .pptx</a>
                <HapusPpt id={p.id} />
              </div>
            </div>
          ))}
          {riwayat.length === 0 && <p className="muted text-sm">Belum ada presentasi. Buat yang pertama di atas.</p>}
        </div>
      </div>
    </div>
  );
}