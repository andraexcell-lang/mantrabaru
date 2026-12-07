import { getDb } from '@/lib/db.js';
import { rp } from '@/lib/ui.js';
import { StatCard, Judul, Badge, Kosong } from '@/components/AdminUi';
import { adminCairkanAfiliasi } from '@/server/actions/admin';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin — Afiliasi' };

export default async function AdminAfiliasiPage() {
  const db = getDb();
  const users = db.users || [];
  const aff = db.affiliate || {};
  const namaUser = (id) => users.find((u) => u.id === id)?.nama || id;

  const baris = Object.entries(aff).map(([userId, a]) => ({ userId, ...a }));
  const totalKomisi = baris.reduce((a, r) => a + (r.komisi || 0), 0);
  const saldoTersisa = baris.reduce((a, r) => a + (r.saldo || 0), 0);
  const totalDicairkan = baris.reduce((a, r) => a + (r.dicairkan || 0), 0);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Afiliator" nilai={baris.length} ikon="user-check" warna="ungu" />
        <StatCard label="Total Komisi" nilai={rp(totalKomisi)} ikon="chart-line" warna="emas" />
        <StatCard label="Saldo Belum Dicairkan" nilai={rp(saldoTersisa)} ikon="wallet" warna="merah" />
        <StatCard label="Sudah Dicairkan" nilai={rp(totalDicairkan)} ikon="arrow-up-right" warna="hijau" />
      </div>

      <section className="card overflow-hidden">
        <div className="border-b border-line px-4 py-3">
          <Judul ikon="user-check" judul="Program Afiliasi" sub="Cairkan komisi afiliator. Nominal kosong = cairkan seluruh saldo." />
        </div>
        {baris.length ? (
          <div className="overflow-x-auto">
            <table className="table-basic min-w-[900px]">
              <thead>
                <tr><th>Afiliator</th><th>Kode</th><th>Klik</th><th>Pendaftar</th><th>Komisi</th><th>Saldo</th><th>Dicairkan</th><th>Cairkan</th></tr>
              </thead>
              <tbody>
                {baris.map((r) => (
                  <tr key={r.userId}>
                    <td className="max-w-[200px]">
                      <div className="truncate font-semibold text-brand-dark">{namaUser(r.userId)}</div>
                      <div className="truncate text-[11px] text-muted-fg">{(r.persen || 0)}% komisi</div>
                    </td>
                    <td className="whitespace-nowrap font-mono text-xs">{r.kode || '—'}</td>
                    <td className="whitespace-nowrap">{(r.klik || 0).toLocaleString('id-ID')}</td>
                    <td className="whitespace-nowrap">{(r.pendaftar || 0).toLocaleString('id-ID')}</td>
                    <td className="whitespace-nowrap font-semibold">{rp(r.komisi)}</td>
                    <td className="whitespace-nowrap font-semibold text-emerald-600 dark:text-emerald-400">{rp(r.saldo)}</td>
                    <td className="whitespace-nowrap text-xs text-muted-fg">{rp(r.dicairkan)}</td>
                    <td>
                      {r.saldo > 0 ? (
                        <form action={adminCairkanAfiliasi} className="flex items-center gap-1.5">
                          <input type="hidden" name="userId" value={r.userId} />
                          <input name="nominal" type="number" min="0" max={r.saldo} placeholder={String(r.saldo)} className="field w-28 py-1.5 text-xs" />
                          <button type="submit" className="btn-primary btn-sm">Cairkan</button>
                        </form>
                      ) : <Badge warna="abu">saldo kosong</Badge>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <div className="p-4"><Kosong>Belum ada afiliator terdaftar.</Kosong></div>}
      </section>
    </div>
  );
}
