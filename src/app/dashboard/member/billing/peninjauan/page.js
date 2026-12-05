import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { rp, tanggal } from '@/lib/ui';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Peninjauan Pembayaran' };

export default async function PeninjauanPage() {
  const user = await getCurrentUser();
  const db = getDb();
  const transaksi = db.transaksi.filter((t) => t.userId === user.id);
  const menunggu = transaksi.filter((t) => t.status === 'menunggu');
  const berhasil = transaksi.filter((t) => t.status === 'berhasil');
  const total = berhasil.reduce((n, t) => n + t.nominal, 0);

  return (
    <div className="mx-auto max-w-4xl">
      <Link href="/dashboard/member/billing" className="muted text-xs">← Billing</Link>
      <h1 className="h-title mt-2 text-2xl">Peninjauan pembayaran</h1>
      <p className="muted mt-1 text-sm">Rekonsiliasi otomatis: setiap order dicocokkan dengan mutasi QRIS.</p>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="card p-4"><p className="muted text-xs">Total dibayar</p><p className="h-title mt-1 text-xl">{rp(total)}</p></div>
        <div className="card p-4"><p className="muted text-xs">Transaksi berhasil</p><p className="h-title mt-1 text-xl">{berhasil.length}</p></div>
        <div className="card p-4"><p className="muted text-xs">Menunggu</p><p className="h-title mt-1 text-xl">{menunggu.length}</p></div>
      </div>

      <div className="card-pad mt-4">
        <h2 className="h-title text-base">Status peninjauan</h2>
        <ul className="mt-2 space-y-2 text-sm">
          {transaksi.map((t) => (
            <li key={t.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2">
              <span>
                <span className="font-mono text-xs">{t.orderId}</span> · {t.detail}
                <span className="muted block text-xs">{tanggal(t.at, { jam: true })} · {rp(t.nominal)}</span>
              </span>
              <span className={t.status === 'berhasil' ? 'badge-green' : t.status === 'menunggu' ? 'badge-gold' : 'badge-gray'}>
                {t.status === 'berhasil' ? 'cocok' : t.status === 'menunggu' ? 'menunggu mutasi' : t.status}
              </span>
            </li>
          ))}
          {transaksi.length === 0 && <li className="muted text-sm">Belum ada data.</li>}
        </ul>
      </div>

      <div className="card-pad mt-4 text-sm">
        <h2 className="h-title text-base">Butuh bantuan?</h2>
        <p className="muted mt-1 text-xs">Jika pembayaran sudah terpotong namun paket belum aktif, kirim bukti transfer ke billing@mantrariset.com dengan subjek <em>Rekonsiliasi + nomor order</em>. Peninjauan maksimal 1×24 jam.</p>
      </div>
    </div>
  );
}