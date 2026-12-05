import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { saldo } from '@/lib/kredit';
import { PAKET } from '@/lib/seed/paket';
import BerandaMember from '@/components/BerandaMember';

export const dynamic = 'force-dynamic';

export const metadata = { title: { absolute: 'Mantra Riset — Dari skripsi sampai artikel jurnal — lebih cepat, kredibel, sesuai standar akademik.' } };

export default async function BerandaDasbor() {
  const user = await getCurrentUser();
  const db = getDb();
  const langganan = db.langganan?.[user.id] || null;
  const paket = langganan?.paketId ? PAKET[langganan.paketId] : null;

  const proyek = db.proyek
    .filter((p) => p.userId === user.id)
    .sort((a, b) => new Date(b.diperbarui || b.dibuat || 0) - new Date(a.diperbarui || a.dibuat || 0))
    .map((p) => {
      const bab = p.bab || [];
      const selesai = bab.filter((b) => (b.sub || []).length && b.sub.every((s) => s.status === 'diterima')).length;
      const total = bab.length || 5;
      return {
        id: p.id,
        judul: p.judul,
        jenis: p.jenis || 'Skripsi',
        jenjang: p.jenjang || 'S1',
        babSelesai: selesai,
        totalBab: total,
        progres: total ? Math.round((selesai / total) * 100) : 0,
        diperbarui: p.diperbarui || p.dibuat,
      };
    });

  return (
    <BerandaMember
      panggilan={user.panggilan || ''}
      nama={user.nama || user.email}
      admin={user.role === 'admin'}
      saldo={saldo(user.id)}
      paket={paket ? { nama: paket.nama, durasi: paket.durasi } : null}
      proyek={proyek}
    />
  );
}