import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import AsistenChat from '@/components/AsistenChat';
import { TOOLS } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'AI Mantra Riset' };

export default async function AsistenPage() {
  const user = await getCurrentUser();
  const db = getDb();
  const daftar = db.percakapan.filter((c) => c.userId === user.id).map((c) => ({ id: c.id, judul: c.judul, jumlah: c.pesan.length }));
  const pertama = db.percakapan.find((c) => c.userId === user.id);
  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{TOOLS.asisten.ikon} {TOOLS.asisten.label}</p>
        <h1 className="h-title mt-1 text-2xl">Tanya apa saja soal riset Anda</h1>
        <p className="muted mt-1 text-sm">Kredit dipotong sesuai aksi yang diminta. Percakapan tersimpan otomatis.</p>
      </div>
      <AsistenChat awalDaftar={daftar} awalId={pertama?.id || ''} awalPesan={pertama?.pesan || []} />
    </div>
  );
}