import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { saldo } from '@/lib/kredit';
import BillingClient from '@/components/BillingClient';
import { PAKET, TOPUP } from '@/lib/seed/paket';
import { rp, tanggal } from '@/lib/ui';
import { TOOLS } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Billing' };

export default async function BillingPage() {
  const user = await getCurrentUser();
  const db = getDb();
  const langganan = db.langganan?.[user.id] || null;
  const transaksi = db.transaksi.filter((t) => t.userId === user.id);

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{TOOLS.billing.ikon} {TOOLS.billing.label}</p>
          <h1 className="h-title mt-1 text-2xl">Langganan & pembayaran</h1>
          <p className="muted mt-1 text-sm">QRIS otomatis, aktivasi instan. Saldo: <strong>{saldo(user.id)} kredit</strong>.</p>
        </div>
        <Link href="/dashboard/member/billing/peninjauan" className="btn-ghost btn-sm">Peninjauan pembayaran</Link>
      </div>

      <BillingClient paket={PAKET} topup={TOPUP} langganan={langganan} />

      <h2 className="h-title mt-6 text-base">Riwayat transaksi</h2>
      <div className="mt-2 overflow-auto">
        <table className="table-basic">
          <thead><tr><th>Order</th><th>Detail</th><th>Nominal</th><th>Metode</th><th>Status</th><th>Tanggal</th></tr></thead>
          <tbody>
            {transaksi.map((t) => (
              <tr key={t.id}>
                <td className="font-mono text-xs">{t.orderId}</td>
                <td>{t.detail}</td>
                <td>{rp(t.nominal)}</td>
                <td className="uppercase">{t.metode}</td>
                <td><span className={t.status === 'berhasil' ? 'badge-green' : t.status === 'menunggu' ? 'badge-gold' : 'badge-gray'}>{t.status}</span></td>
                <td className="muted text-xs">{tanggal(t.at, { jam: true })}</td>
              </tr>
            ))}
            {transaksi.length === 0 && <tr><td colSpan={6} className="muted text-sm">Belum ada transaksi.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}