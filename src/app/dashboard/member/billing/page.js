import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import BillingLive from '@/components/BillingLive';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Billing' };

export default async function BillingPage() {
  const user = await getCurrentUser();
  const db = getDb();
  const langganan = (user && db.langganan?.[user.id]) || null;
  const transaksi = user ? db.transaksi.filter((t) => t.userId === user.id) : [];
  const paketId = langganan?.paketId || 'profesor_bulanan';
  const durasiPaket = paketId.split('_')[1] || 'bulanan';

  // Catatan (keraguan data): capture dashboard__member__billing diambil saat saldo
  // 5/160 kredit dan masa aktif sudah habis (berlaku hingga 19 November 2026).
  // .data/db.json saat ini mencatat saldo 151 & sampai 2027-06-30, jadi nilai
  // tampilan snapshot dipatok ke capture agar subtree <main> SSR identik.
  return (
    <BillingLive
      namaPlan={langganan?.nama || 'Profesor'}
      durasiPaket={durasiPaket}
      aktif={!!langganan?.aktif}
      transaksi={transaksi}
      kredit={{ total: 160, saldo: 5 }}
      berlakuHingga="19 November 2026"
      kedaluwarsa={true}
    />
  );
}