import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import AsistenChat from '@/components/AsistenChat';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'AI Mantra Riset' };

export default async function AsistenPage() {
  const user = await getCurrentUser();
  const db = getDb();
  const daftar = db.percakapan.filter((c) => c.userId === user.id).map((c) => ({ id: c.id, judul: c.judul, jumlah: c.pesan.length }));
  const pertama = db.percakapan.find((c) => c.userId === user.id);
  return (
    <div className="mx-auto max-w-6xl">
      <AsistenChat awalDaftar={daftar} awalId={pertama?.id || ''} awalPesan={pertama?.pesan || []} />
    </div>
  );
}
