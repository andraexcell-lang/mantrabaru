import { getDb } from '@/lib/db.js';
import { waktu } from '@/lib/ui.js';
import { StatCard, Judul, Badge, Kosong } from '@/components/AdminUi';
import { adminHapusPesan } from '@/server/actions/admin';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin — Komunitas' };

export default async function AdminKomunitasPage({ searchParams }) {
  const sp = await searchParams;
  const grupId = String(sp?.grup || '').trim();

  const db = getDb();
  const grup = db.komunitas?.grup || [];
  const semuaPesan = (db.komunitas?.pesan || []).slice().sort((a, b) => new Date(b.at || 0) - new Date(a.at || 0));
  const pesan = grupId ? semuaPesan.filter((m) => m.grupId === grupId) : semuaPesan;
  const namaGrup = (id) => grup.find((g) => g.id === id)?.nama || id;
  const totalAnggota = grup.reduce((a, g) => a + (g.anggota || 0), 0);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Grup Diskusi" nilai={grup.length} ikon="message-circle" warna="biru" />
        <StatCard label="Total Anggota" nilai={totalAnggota.toLocaleString('id-ID')} ikon="users-round" warna="hijau" />
        <StatCard label="Total Pesan" nilai={semuaPesan.length} ikon="file-text" warna="emas" />
        <StatCard label="Pesan Ditampilkan" nilai={pesan.length} ikon="chart-column" warna="ungu" />
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {grup.map((g) => (
          <section key={g.id} className="card-pad">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full" style={{ backgroundColor: g.warna || '#2563EB' }} />
              <h3 className="font-heading text-sm font-bold text-brand-dark">{g.nama}</h3>
            </div>
            <p className="mt-1 line-clamp-2 text-xs text-muted-fg">{g.deskripsi}</p>
            <div className="mt-2 flex items-center justify-between text-xs">
              <span className="text-muted-fg">{(g.anggota || 0).toLocaleString('id-ID')} anggota</span>
              <Badge warna="biru">{semuaPesan.filter((m) => m.grupId === g.id).length} pesan</Badge>
            </div>
          </section>
        ))}
      </div>

      <section className="card overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3">
          <Judul ikon="message-circle" judul="Moderasi Pesan" sub={`${pesan.length} pesan`} />
          <form method="get" className="ml-auto flex items-center gap-2">
            <select name="grup" defaultValue={grupId} className="field w-56 py-1.5 text-xs">
              <option value="">Semua grup</option>
              {grup.map((g) => <option key={g.id} value={g.id}>{g.nama}</option>)}
            </select>
            <button type="submit" className="btn-primary btn-sm">Filter</button>
          </form>
        </div>
        {pesan.length ? (
          <div className="overflow-x-auto">
            <table className="table-basic min-w-[760px]">
              <thead>
                <tr><th>Grup</th><th>Pengirim</th><th>Isi Pesan</th><th>Waktu</th><th className="text-right">Hapus</th></tr>
              </thead>
              <tbody>
                {pesan.map((m) => (
                  <tr key={m.id}>
                    <td className="whitespace-nowrap text-xs"><Badge warna="biru">{namaGrup(m.grupId)}</Badge></td>
                    <td className="whitespace-nowrap">{m.nama}</td>
                    <td className="max-w-[420px]"><span className="line-clamp-2 text-xs">{m.teks}</span></td>
                    <td className="whitespace-nowrap text-xs text-muted-fg">{waktu(m.at)}</td>
                    <td className="text-right">
                      <form action={adminHapusPesan}>
                        <input type="hidden" name="id" value={m.id} />
                        <button type="submit" className="rounded-md px-2 py-1 text-xs font-semibold text-danger hover:bg-danger/10">Hapus</button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <div className="p-4"><Kosong>Belum ada pesan pada filter ini.</Kosong></div>}
      </section>
    </div>
  );
}
