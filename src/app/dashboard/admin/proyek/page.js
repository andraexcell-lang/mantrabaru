import { getDb } from '@/lib/db.js';
import { waktu, progresProyek } from '@/lib/ui.js';
import { Judul, Badge, Kosong } from '@/components/AdminUi';
import { adminHapusProyek } from '@/server/actions/admin';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin — Proyek' };

export default async function AdminProyekPage({ searchParams }) {
  const sp = await searchParams;
  const q = String(sp?.q || '').toLowerCase().trim();
  const db = getDb();
  const users = db.users || [];
  const namaUser = (id) => users.find((u) => u.id === id)?.nama || id;

  const semua = (db.proyek || []).slice().sort((a, b) => new Date(b.diperbarui || b.dibuat || 0) - new Date(a.diperbarui || a.dibuat || 0));
  const proyek = q ? semua.filter((p) => `${p.judul} ${namaUser(p.userId)}`.toLowerCase().includes(q)) : semua;

  const jumlahSub = (p) => (p.bab || []).reduce((a, b) => a + (b.sub?.length || 0), 0);

  return (
    <div className="space-y-4">
      <section className="card-pad">
        <div className="flex flex-wrap items-center gap-3">
          <Judul ikon="file-text" judul="Proyek Penelitian" sub={`${proyek.length} dari ${semua.length} proyek`} />
          <form method="get" className="ml-auto flex w-full max-w-sm items-center gap-2 sm:w-auto">
            <input name="q" defaultValue={q} placeholder="Cari judul atau pemilik…" className="field" />
            <button type="submit" className="btn-primary btn-sm">Cari</button>
          </form>
        </div>
      </section>

      <section className="card overflow-hidden">
        {proyek.length ? (
          <div className="overflow-x-auto">
            <table className="table-basic min-w-[980px]">
              <thead>
                <tr>
                  <th>Judul</th>
                  <th>Pemilik</th>
                  <th>Jenjang</th>
                  <th>Metode</th>
                  <th>Bab / Sub</th>
                  <th>Progres</th>
                  <th>Kredit</th>
                  <th>Diperbarui</th>
                  <th className="text-right">Hapus</th>
                </tr>
              </thead>
              <tbody>
                {proyek.map((p) => (
                  <tr key={p.id}>
                    <td className="max-w-[340px]">
                      <div className="line-clamp-2 font-semibold text-brand-dark">{p.judul}</div>
                      <div className="text-[11px] text-muted">{p.id}</div>
                    </td>
                    <td className="whitespace-nowrap">{namaUser(p.userId)}</td>
                    <td><Badge warna="biru">{p.jenjang || 'S1'}</Badge></td>
                    <td className="max-w-[160px]"><span className="line-clamp-1 text-xs">{p.metode || '-'}</span></td>
                    <td className="whitespace-nowrap text-xs">{(p.bab || []).length} / {jumlahSub(p)}</td>
                    <td className="whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-line">
                          <div className="h-full rounded-full bg-brand-blue" style={{ width: `${progresProyek(p)}%` }} />
                        </div>
                        <span className="text-xs font-semibold">{progresProyek(p)}%</span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap text-xs">{(p.kreditTerpakai || 0).toLocaleString('id-ID')}</td>
                    <td className="whitespace-nowrap text-xs text-muted-fg">{waktu(p.diperbarui || p.dibuat)}</td>
                    <td className="text-right">
                      <form action={adminHapusProyek}>
                        <input type="hidden" name="id" value={p.id} />
                        <button type="submit" className="rounded-md px-2 py-1 text-xs font-semibold text-danger hover:bg-danger/10">Hapus</button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <div className="p-4"><Kosong>Tidak ada proyek yang cocok.</Kosong></div>}
      </section>
    </div>
  );
}