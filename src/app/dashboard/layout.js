import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth.js';
import { getDb } from '@/lib/db.js';
import { INFO_UPDATE_DEFAULT } from '@/lib/seed/info.js';
import { saldo } from '@/lib/kredit.js';
import DashShell from '@/components/DashShell';

export const dynamic = 'force-dynamic';

export default async function DashboardLayout({ children }) {
  const user = await getCurrentUser();
  if (!user) redirect('/login?callbackUrl=/dashboard/member');
  const db = getDb();
  const langganan = db.langganan?.[user.id] || null;
  const kredit = { saldo: saldo(user.id) };
  const info = db.infoUpdate || INFO_UPDATE_DEFAULT;
  // Presence SSR — persis live (lihat /api/komunitas/denyut: jendela aktif 70 detik).
  // Dipakai DashShell untuk indikator "N online" pada item Grup Diskusi + bilah atas.
  const sekarang = Date.now();
  const online = Object.values(db.presence || {}).filter((t) => sekarang - t < 70000).length;
  return <DashShell user={{ id: user.id, nama: user.nama, email: user.email, role: user.role }} langganan={langganan} kredit={kredit} info={info} online={online} gerbangProyek={db.gerbangProyek || []}>{children}</DashShell>;
}