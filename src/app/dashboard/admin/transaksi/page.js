import { getDb } from '@/lib/db.js';
import { rp, waktu } from '@/lib/ui.js';
import { StatCard, Judul, Badge, Kosong } from '@/components/AdminUi';
import { adminUbahTransaksi } from '@/server/actions/admin';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin — Transaksi' };

const STATUS = ['berhasil', 'menunggu', 'gagal', 'refund'];

export default async function AdminTransaksiPage() {
  const db = getDb();
  const users = db.users || [];
  const namaUser = (id) => users.find((u) => u.id === id)?.nama || id;
  const trx = (db.transaksi || []).slice().sort((a, b) => new Date(b.at || 0) - new Date(a.at || 0));

  const pendapatan = trx.filter((t) => t.status === 'berhasil').reduce((a, t) => a + (t.nominal || 0), 0);
  const menunggu = trx.filter((t) => t.status === 'menunggu');
  const totalNominal = trx.reduce((a, t) => a + (t.nominal || 0), 0);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Transaksi" nilai={trx.length} ikon="credit-card" warna="biru" />
        <StatCard label="Pendapatan Berhasil" nilai={rp(pendapatan)} ikon="chart-line" warna="hijau" />
        <StatCard label="Menunggu" nilai={menunggu.length} sub={rp(menunggu.reduce((a, t) => a + (t.nominal || 0), 0))} ikon="qr-code" warna="emas" />
        <StatCard label="Nilai Semua Order" nilai={rp(totalNominal)} ikon="wallet" warna="slate" />
      </div>

      <section className="card overflow-hidden">
        <div className="border-b border-line px-4 py-3">
          <Judul ikon="credit-card" judul="Daftar Transaksi" sub="Ubah status untuk menandai lunas, menunggu, gagal, atau refund." />
        </div>
        {trx.length ? (
          <div className="overflow-x-auto">
            <table className="table-basic min-w-[900px]">
              <thead>
                <tr><th>Order</th><th>Pengguna</th><th>Paket</th><th>Nominal</th><th>Metode</th><th>Status</th><th>Waktu</th></tr>
              </thead>
              <tbody>
                {trx.map((t) => (
                  <tr key={t.id}>
                    <td className="whitespace-nowrap font-mono text-xs">{t.orderId || t.id}</td>
                    <td className="whitespace-nowrap">{namaUser(t.userId)}</td>
                    <td className="max-w-[200px]"><span className="line-clamp-1 text-xs">{t.detail || t.paketId || '-'}</span></td>
                    <td className="whitespace-nowrap font-semibold">{rp(t.nominal)}</td>
                    <td className="uppercase text-xs text-muted-fg">{t.metode || '-'}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <Badge warna={t.status === 'berhasil' ? 'hijau' : t.status === 'menunggu' ? 'emas' : t.status === 'refund' ? 'biru' : 'merah'}>{t.status}</Badge>
                        <form action={adminUbahTransaksi} className="flex items-center gap-1">
                          <input type="hidden" name="id" value={t.id} />
                          <select name="status" defaultValue={STATUS.includes(t.status) ? t.status : 'menunggu'} className="field w-24 py-1 text-xs">
                            {STATUS.map((s) => <option key={s} value={s}>{s}</option>)}
                          </select>
                          <button type="submit" className="btn-ghost btn-sm">Set</button>
                        </form>
                      </div>
                    </td>
                    <td className="whitespace-nowrap text-xs text-muted-fg">{waktu(t.at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <div className="p-4"><Kosong>Belum ada transaksi.</Kosong></div>}
      </section>
    </div>
  );
}