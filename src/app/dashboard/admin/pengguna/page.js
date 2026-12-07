import { getDb } from '@/lib/db.js';
import { getCurrentUser } from '@/lib/auth.js';
import { rp, tanggal } from '@/lib/ui.js';
import { Judul, Badge, Kosong } from '@/components/AdminUi';
import { adminUbahRole, adminSetKredit, adminHapusUser } from '@/server/actions/admin';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin — Pengguna' };

export default async function AdminPenggunaPage({ searchParams }) {
  const sp = await searchParams;
  const q = String(sp?.q || '').toLowerCase().trim();
  const db = getDb();
  const me = await getCurrentUser();

  const semua = (db.users || []).slice().sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  const users = q
    ? semua.filter((u) => `${u.nama} ${u.email} ${u.universitas || ''}`.toLowerCase().includes(q))
    : semua;

  const jumlahProyek = (id) => (db.proyek || []).filter((p) => p.userId === id).length;

  return (
    <div className="space-y-4">
      <section className="card-pad">
        <div className="flex flex-wrap items-center gap-3">
          <Judul ikon="users-round" judul="Pengguna" sub={`${users.length} dari ${semua.length} akun`} />
          <form method="get" className="ml-auto flex w-full max-w-sm items-center gap-2 sm:w-auto">
            <input name="q" defaultValue={q} placeholder="Cari nama, email, kampus…" className="field" />
            <button type="submit" className="btn-primary btn-sm">Cari</button>
          </form>
        </div>
      </section>

      <section className="card overflow-hidden">
        {users.length ? (
          <div className="overflow-x-auto">
            <table className="table-basic min-w-[960px]">
              <thead>
                <tr>
                  <th>Pengguna</th>
                  <th>Peran</th>
                  <th>Langganan</th>
                  <th>Kredit</th>
                  <th>Proyek</th>
                  <th>Dibuat</th>
                  <th className="text-right">Hapus</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => {
                  const l = db.langganan?.[u.id];
                  const k = db.kredit?.[u.id] || { saldo: 0, terpakai: 0 };
                  const aktif = !!l && l.aktif && (!l.sampai || new Date(l.sampai).getTime() > Date.now());
                  return (
                    <tr key={u.id}>
                      <td className="max-w-[260px]">
                        <div className="flex items-center gap-2">
                          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-blue text-xs font-bold text-white">
                            {(u.nama || '?').trim().charAt(0).toUpperCase()}
                          </span>
                          <div className="min-w-0">
                            <div className="truncate font-semibold text-brand-dark">{u.nama}</div>
                            <div className="truncate text-xs text-muted-fg">{u.email}</div>
                            {u.universitas ? <div className="truncate text-[11px] text-muted">{u.universitas}</div> : null}
                          </div>
                        </div>
                      </td>
                      <td>
                        <form action={adminUbahRole} className="flex items-center gap-1.5">
                          <input type="hidden" name="userId" value={u.id} />
                          <select name="role" defaultValue={u.role === 'admin' ? 'admin' : 'user'} className="field w-24 py-1.5 text-xs">
                            <option value="user">Member</option>
                            <option value="admin">Admin</option>
                          </select>
                          <button type="submit" className="btn-ghost btn-sm">Set</button>
                        </form>
                      </td>
                      <td className="whitespace-nowrap">
                        {l ? (
                          <div className="space-y-1">
                            <div className="text-xs font-semibold text-brand-dark">{l.nama}</div>
                            <Badge warna={aktif ? 'hijau' : 'merah'}>{aktif ? 'aktif' : 'berakhir'}</Badge>
                            {l.sampai ? <div className="text-[11px] text-muted-fg">s/d {tanggal(l.sampai)}</div> : null}
                          </div>
                        ) : <Badge warna="abu">tanpa paket</Badge>}
                      </td>
                      <td>
                        <form action={adminSetKredit} className="flex items-center gap-1.5">
                          <input type="hidden" name="userId" value={u.id} />
                          <input name="saldo" type="number" min="0" defaultValue={k.saldo || 0} className="field w-20 py-1.5 text-xs" />
                          <button type="submit" className="btn-ghost btn-sm">Set</button>
                        </form>
                        <div className="mt-1 text-[11px] text-muted-fg">terpakai {(k.terpakai || 0).toLocaleString('id-ID')}</div>
                      </td>
                      <td className="whitespace-nowrap">{jumlahProyek(u.id)}</td>
                      <td className="whitespace-nowrap text-xs text-muted-fg">{tanggal(u.createdAt)}</td>
                      <td className="text-right">
                        {u.id === me?.id ? (
                          <span className="text-[11px] text-muted-fg">akun Anda</span>
                        ) : (
                          <form action={adminHapusUser}>
                            <input type="hidden" name="userId" value={u.id} />
                            <button type="submit" className="rounded-md px-2 py-1 text-xs font-semibold text-danger hover:bg-danger/10">Hapus</button>
                          </form>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : <div className="p-4"><Kosong>Tidak ada pengguna yang cocok.</Kosong></div>}
      </section>

      <p className="text-xs text-muted-fg">
        Catatan: menghapus pengguna ikut menghapus proyek, kredit, langganan, kunci API, dan sesi miliknya.
        Akun admin yang sedang dipakai tidak bisa dihapus. Total pendapatan platform saat ini {rp((db.transaksi || []).filter((t) => t.status === 'berhasil').reduce((a, t) => a + (t.nominal || 0), 0))}.
      </p>
    </div>
  );
}