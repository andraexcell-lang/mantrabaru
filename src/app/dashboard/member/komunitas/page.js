import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import KomunitasChat from '@/components/KomunitasChat';
import { TOOLS } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Grup Diskusi' };

export default async function KomunitasPage() {
  const user = await getCurrentUser();
  const db = getDb();
  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{TOOLS.komunitas.ikon} {TOOLS.komunitas.label}</p>
        <h1 className="h-title mt-1 text-2xl">Diskusi, DM, dan presence</h1>
        <p className="muted mt-1 text-sm">Gratis untuk semua anggota. Pesan grup & DM tersimpan di server.</p>
      </div>
      <KomunitasChat user={{ id: user.id, nama: user.nama }} grup={db.komunitas.grup} />
    </div>
  );
}