import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import SidangForm from '@/components/SidangForm';
import { LANGKAH_SIDANG } from '@/lib/seed/akademik';
import { TOOLS } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Simulasi Sidang' };

export default async function SidangPage() {
  const user = await getCurrentUser();
  const db = getDb();
  const proyek = db.proyek.filter((p) => p.userId === user.id);
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{TOOLS.sidang.ikon} {TOOLS.sidang.label}</p>
        <h1 className="h-title mt-1 text-2xl">Latihan sidang dengan penguji AI</h1>
        <p className="muted mt-1 text-sm">4 karakter penguji, 3 gaya, 15/30 menit. Rapor 6 aspek setelah sesi.</p>
      </div>

      <div className="mb-4 card-pad">
        <p className="text-sm font-semibold">7 langkah sidang</p>
        <ol className="muted mt-2 grid gap-1 text-xs sm:grid-cols-2">
          {LANGKAH_SIDANG.map((l, i) => <li key={l}>{i + 1}. {l}</li>)}
        </ol>
      </div>

      <SidangForm proyek={proyek} panggilan={user.panggilan || 'Dedi'} />
    </div>
  );
}