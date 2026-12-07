import { getDb } from '@/lib/db.js';
import { waktu } from '@/lib/ui.js';
import { StatCard, Judul, Badge, Kosong } from '@/components/AdminUi';
import { adminTambahVoucher, adminHapusVoucher } from '@/server/actions/admin';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin — Voucher' };

export default async function AdminVoucherPage() {
  const db = getDb();
  const voucher = db.voucher || [];
  const aktif = voucher.filter((v) => v.aktif !== false);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Voucher" nilai={voucher.length} ikon="gift" warna="ungu" />
        <StatCard label="Voucher Aktif" nilai={aktif.length} ikon="shield-check" warna="hijau" />
        <StatCard label="Total Pemakaian" nilai={voucher.reduce((a, v) => a + (v.terpakai || 0), 0)} ikon="qr-code" warna="emas" />
        <StatCard label="Rata-rata Diskon" nilai={voucher.length ? Math.round(voucher.reduce((a, v) => a + (v.persen || 0), 0) / voucher.length) + '%' : '0%'} ikon="chart-line" warna="biru" />
      </div>

      <section className="card-pad">
        <Judul ikon="gift" judul="Tambah Voucher" sub="Kode diskon persen untuk pembelian paket." />
        <form action={adminTambahVoucher} className="mt-3 flex flex-wrap items-end gap-3">
          <label className="block">
            <span className="label">Kode</span>
            <input name="kode" placeholder="MISAL: HEMAT20" className="field w-48 uppercase" required />
          </label>
          <label className="block">
            <span className="label">Diskon (%)</span>
            <input name="persen" type="number" min="1" max="100" defaultValue="10" className="field w-28" />
          </label>
          <label className="block">
            <span className="label">Batas pakai</span>
            <input name="maksPakai" type="number" min="0" defaultValue="0" className="field w-28" />
          </label>
          <button type="submit" className="btn-primary btn-sm">Tambah Voucher</button>
          <span className="text-xs text-muted-fg">Batas pakai 0 = tanpa batas.</span>
        </form>
      </section>

      <section className="card overflow-hidden">
        <div className="border-b border-line px-4 py-3">
          <Judul ikon="gift" judul="Daftar Voucher" sub={`${voucher.length} kode`} />
        </div>
        {voucher.length ? (
          <div className="overflow-x-auto">
            <table className="table-basic min-w-[720px]">
              <thead>
                <tr><th>Kode</th><th>Diskon</th><th>Terpakai</th><th>Batas</th><th>Status</th><th>Dibuat</th><th className="text-right">Hapus</th></tr>
              </thead>
              <tbody>
                {voucher.map((v) => (
                  <tr key={v.id}>
                    <td className="whitespace-nowrap font-mono font-semibold text-brand-dark">{v.kode}</td>
                    <td className="whitespace-nowrap font-semibold">{v.persen}%</td>
                    <td className="whitespace-nowrap">{(v.terpakai || 0).toLocaleString('id-ID')}</td>
                    <td className="whitespace-nowrap">{(v.maksPakai || 0) === 0 ? '∞' : (v.maksPakai || 0).toLocaleString('id-ID')}</td>
                    <td><Badge warna={v.aktif === false ? 'merah' : 'hijau'}>{v.aktif === false ? 'nonaktif' : 'aktif'}</Badge></td>
                    <td className="whitespace-nowrap text-xs text-muted-fg">{waktu(v.dibuat)}</td>
                    <td className="text-right">
                      <form action={adminHapusVoucher}>
                        <input type="hidden" name="id" value={v.id} />
                        <button type="submit" className="rounded-md px-2 py-1 text-xs font-semibold text-danger hover:bg-danger/10">Hapus</button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <div className="p-4"><Kosong>Belum ada voucher. Tambahkan kode pertama di atas.</Kosong></div>}
      </section>
    </div>
  );
}
