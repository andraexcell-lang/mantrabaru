import { getDb } from '@/lib/db.js';
import { StatCard, Judul, Badge, Kosong } from '@/components/AdminUi';
import { adminVerifikasiInstitusi } from '@/server/actions/admin';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin — Institusi' };

export default async function AdminInstitusiPage() {
  const db = getDb();
  const users = db.users || [];
  const verif = db.institusiVerifikasi || {};

  // Kelompokkan pengguna per universitas (kosong = belum diisi)
  const peta = new Map();
  for (const u of users) {
    const nama = (u.universitas || '').trim() || '(belum diisi)';
    const g = peta.get(nama) || { nama, jumlah: 0, jurusan: new Set(), jenjang: new Set(), user: [] };
    g.jumlah += 1;
    if (u.jurusan) g.jurusan.add(u.jurusan);
    if (u.jenjang) g.jenjang.add(u.jenjang);
    g.user.push(u);
    peta.set(nama, g);
  }
  const institusi = [...peta.values()].sort((a, b) => b.jumlah - a.jumlah || a.nama.localeCompare(b.nama));
  const terverifikasi = institusi.filter((i) => verif[i.nama]).length;

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Institusi" nilai={institusi.length} sub="dari data pengguna" ikon="graduation-cap" warna="biru" />
        <StatCard label="Terverifikasi" nilai={terverifikasi} ikon="shield-check" warna="hijau" />
        <StatCard label="Belum Verifikasi" nilai={institusi.length - terverifikasi} ikon="qr-code" warna="emas" />
        <StatCard label="Pengguna Terdaftar" nilai={users.length} ikon="users-round" warna="slate" />
      </div>

      <section className="card overflow-hidden">
        <div className="border-b border-line px-4 py-3">
          <Judul ikon="graduation-cap" judul="Institusi / Kampus" sub="Dikelompokkan dari kolom universitas pada profil pengguna. Tandai verifikasi untuk kampus resmi." />
        </div>
        {institusi.length ? (
          <div className="overflow-x-auto">
            <table className="table-basic min-w-[760px]">
              <thead>
                <tr><th>Institusi</th><th>Jurusan</th><th>Jenjang</th><th>Pengguna</th><th>Status</th><th className="text-right">Verifikasi</th></tr>
              </thead>
              <tbody>
                {institusi.map((i) => {
                  const ok = !!verif[i.nama];
                  return (
                    <tr key={i.nama}>
                      <td className="max-w-[320px]">
                        <div className="truncate font-semibold text-brand-dark">{i.nama}</div>
                        <div className="truncate text-[11px] text-muted-fg">{i.user.slice(0, 4).map((u) => u.nama).join(', ')}{i.user.length > 4 ? ` +${i.user.length - 4} lagi` : ''}</div>
                      </td>
                      <td className="max-w-[220px]"><span className="line-clamp-1 text-xs">{[...i.jurusan].join(', ') || '—'}</span></td>
                      <td className="whitespace-nowrap text-xs">{[...i.jenjang].join(', ') || '—'}</td>
                      <td className="whitespace-nowrap font-semibold">{i.jumlah}</td>
                      <td><Badge warna={ok ? 'hijau' : 'abu'}>{ok ? 'terverifikasi' : 'belum'}</Badge></td>
                      <td className="text-right">
                        <form action={adminVerifikasiInstitusi}>
                          <input type="hidden" name="nama" value={i.nama} />
                          <button type="submit" className={ok ? 'btn-ghost btn-sm' : 'btn-primary btn-sm'}>{ok ? 'Batalkan' : 'Verifikasi'}</button>
                        </form>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : <div className="p-4"><Kosong>Belum ada data institusi.</Kosong></div>}
      </section>

      <p className="text-xs text-muted-fg">
        Status verifikasi institusi disimpan pada <code>db.institusiVerifikasi</code> dan dapat dipakai untuk menandai kampus mitra.
      </p>
    </div>
  );
}
