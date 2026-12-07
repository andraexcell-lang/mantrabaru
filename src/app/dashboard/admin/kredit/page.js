import { getDb } from '@/lib/db.js';
import { waktu } from '@/lib/ui.js';
import { StatCard, Judul, Badge, Kosong } from '@/components/AdminUi';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin — Kredit' };

export default async function AdminKreditPage({ searchParams }) {
  const sp = await searchParams;
  const userId = String(sp?.user || '').trim();
  const db = getDb();
  const users = db.users || [];
  const namaUser = (id) => users.find((u) => u.id === id)?.nama || id;

  const semua = (db.ledger || []).slice().sort((a, b) => new Date(b.at || 0) - new Date(a.at || 0));
  const ledger = userId ? semua.filter((l) => l.userId === userId) : semua;

  const beredar = users.filter((u) => u.role !== 'admin').reduce((a, u) => a + (db.kredit?.[u.id]?.saldo || 0), 0);
  const terpakai = users.filter((u) => u.role !== 'admin').reduce((a, u) => a + (db.kredit?.[u.id]?.terpakai || 0), 0);
  const masuk = semua.filter((l) => (l.delta || 0) > 0).reduce((a, l) => a + l.delta, 0);
  const keluar = semua.filter((l) => (l.delta || 0) < 0).reduce((a, l) => a + Math.abs(l.delta), 0);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Kredit Beredar" nilai={beredar.toLocaleString('id-ID')} sub="saldo seluruh member" ikon="wallet" warna="teal" />
        <StatCard label="Total Terpakai" nilai={terpakai.toLocaleString('id-ID')} ikon="chart-line" warna="merah" />
        <StatCard label="Kredit Masuk" nilai={masuk.toLocaleString('id-ID')} sub="top-up, bonus, penyesuaian" ikon="arrow-down-right" warna="hijau" />
        <StatCard label="Kredit Keluar" nilai={keluar.toLocaleString('id-ID')} sub="pemakaian fitur" ikon="arrow-up-right" warna="emas" />
      </div>

      <section className="card overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3">
          <Judul ikon="wallet" judul="Riwayat Kredit" sub={`${ledger.length} entri`} />
          <form method="get" className="ml-auto flex items-center gap-2">
            <select name="user" defaultValue={userId} className="field w-56 py-1.5 text-xs">
              <option value="">Semua pengguna</option>
              {users.map((u) => <option key={u.id} value={u.id}>{u.nama}</option>)}
            </select>
            <button type="submit" className="btn-primary btn-sm">Filter</button>
          </form>
        </div>
        {ledger.length ? (
          <div className="overflow-x-auto">
            <table className="table-basic min-w-[760px]">
              <thead><tr><th>Pengguna</th><th>Delta</th><th>Jenis</th><th>Keterangan</th><th>Waktu</th></tr></thead>
              <tbody>
                {ledger.slice(0, 300).map((l) => (
                  <tr key={l.id}>
                    <td className="whitespace-nowrap">{namaUser(l.userId)}</td>
                    <td className={`whitespace-nowrap font-semibold ${(l.delta || 0) >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-danger'}`}>
                      {(l.delta || 0) >= 0 ? '+' : ''}{(l.delta || 0).toLocaleString('id-ID')}
                    </td>
                    <td><Badge warna={l.jenis === 'kredit_masuk' ? 'hijau' : l.jenis === 'refund' ? 'biru' : 'emas'}>{l.jenis}</Badge></td>
                    <td className="max-w-[360px]"><span className="line-clamp-2 text-xs">{l.ket}</span></td>
                    <td className="whitespace-nowrap text-xs text-muted-fg">{waktu(l.at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <div className="p-4"><Kosong>Belum ada riwayat kredit.</Kosong></div>}
        {ledger.length > 300 ? <div className="border-t border-line px-4 py-2 text-xs text-muted-fg">Menampilkan 300 entri terbaru.</div> : null}
      </section>
    </div>
  );
}