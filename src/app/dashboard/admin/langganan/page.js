import { getDb } from '@/lib/db.js';
import { rp, tanggal } from '@/lib/ui.js';
import { PAKET } from '@/lib/seed/paket.js';
import { StatCard, Judul, Badge, Kosong } from '@/components/AdminUi';
import { adminUbahLangganan } from '@/server/actions/admin';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin — Langganan' };

const DAFTAR_PAKET = Object.values(PAKET);

export default async function AdminLanggananPage() {
  const db = getDb();
  const users = (db.users || []).slice().sort((a, b) => (a.nama || '').localeCompare(b.nama || ''));
  const langganan = db.langganan || {};

  const aktif = users.filter((u) => {
    const l = langganan[u.id];
    return !!l && l.aktif && (!l.sampai || new Date(l.sampai).getTime() > Date.now());
  });
  const berbayar = aktif.filter((u) => u.role !== 'admin');
  const mrr = berbayar.reduce((a, u) => {
    const l = langganan[u.id];
    const p = PAKET[l?.paketId];
    return a + (p ? Math.round(p.harga / Math.max(1, p.bulan || 1)) : 0);
  }, 0);

  const sampai = (l) => (l?.sampai ? tanggal(l.sampai) : '—');

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Langganan Aktif" nilai={aktif.length} sub={`${berbayar.length} berbayar`} ikon="calendar-days" warna="hijau" />
        <StatCard label="Perkiraan MRR" nilai={rp(mrr)} sub="normalisasi ke bulanan" ikon="chart-line" warna="emas" />
        <StatCard label="Tanpa Paket" nilai={users.filter((u) => !langganan[u.id]).length} ikon="users-round" warna="slate" />
        <StatCard label="Jenis Paket" nilai={DAFTAR_PAKET.length} sub="mahasiswa & profesor" ikon="gift" warna="ungu" />
      </div>

      <section className="card overflow-hidden">
        <div className="border-b border-line px-4 py-3">
          <Judul ikon="calendar-days" judul="Langganan Pengguna" sub="Ubah paket, status aktif, dan tanggal berakhir tiap akun." />
        </div>
        {users.length ? (
          <div className="overflow-x-auto">
            <table className="table-basic min-w-[980px]">
              <thead>
                <tr><th>Pengguna</th><th>Paket Saat Ini</th><th>Status</th><th>Berakhir</th><th>Ubah</th></tr>
              </thead>
              <tbody>
                {users.map((u) => {
                  const l = langganan[u.id];
                  const aktifkan = !!l && l.aktif && (!l.sampai || new Date(l.sampai).getTime() > Date.now());
                  return (
                    <tr key={u.id}>
                      <td className="max-w-[240px]">
                        <div className="truncate font-semibold text-brand-dark">{u.nama}</div>
                        <div className="truncate text-xs text-muted-fg">{u.email}</div>
                      </td>
                      <td className="whitespace-nowrap text-xs">
                        {l ? <span className="font-semibold text-brand-dark">{l.nama || l.paketId}</span> : <span className="text-muted-fg">tanpa paket</span>}
                        {l ? <div className="text-[11px] text-muted-fg">{l.paketId}</div> : null}
                      </td>
                      <td><Badge warna={aktifkan ? 'hijau' : l ? 'merah' : 'abu'}>{aktifkan ? 'aktif' : l ? 'berakhir' : 'tanpa paket'}</Badge></td>
                      <td className="whitespace-nowrap text-xs text-muted-fg">{sampai(l)}</td>
                      <td>
                        <form action={adminUbahLangganan} className="flex flex-wrap items-center gap-1.5">
                          <input type="hidden" name="userId" value={u.id} />
                          <select name="paketId" defaultValue={l?.paketId || ''} className="field w-40 py-1.5 text-xs">
                            <option value="">— pilih paket —</option>
                            <option value="admin">Admin — tanpa batas</option>
                            {DAFTAR_PAKET.map((p) => (
                              <option key={p.id} value={p.id}>{p.nama} · {p.durasi} · {rp(p.harga)}</option>
                            ))}
                          </select>
                          <input name="sampai" type="date" defaultValue={l?.sampai ? String(l.sampai).slice(0, 10) : ''} className="field w-36 py-1.5 text-xs" />
                          <label className="flex items-center gap-1 text-xs text-muted-fg">
                            <input name="aktif" type="checkbox" defaultChecked={l?.aktif !== false} className="size-4 rounded border-line" /> aktif
                          </label>
                          <button type="submit" className="btn-primary btn-sm">Simpan</button>
                        </form>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : <div className="p-4"><Kosong>Belum ada pengguna.</Kosong></div>}
      </section>

      <p className="text-xs text-muted-fg">
        Menyimpan langganan akan mengisi nama paket otomatis dari katalog harga. Tanggal berakhir disimpan pada akhir hari (23:59:59 UTC).
      </p>
    </div>
  );
}
