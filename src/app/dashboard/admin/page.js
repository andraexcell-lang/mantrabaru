import Link from 'next/link';
import { getDb } from '@/lib/db.js';
import { rp, tanggal, waktu, progresProyek } from '@/lib/ui.js';
import { StatCard, Judul, Badge, Kosong } from '@/components/AdminUi';

export const dynamic = 'force-dynamic';

export default function AdminRingkasanPage() {
  const db = getDb();
  const users = db.users || [];
  const proyek = db.proyek || [];
  const trx = db.transaksi || [];
  const nowMs = Date.now();

  const adminCount = users.filter((u) => u.role === 'admin').length;
  const pendapatan = trx.filter((t) => t.status === 'berhasil').reduce((a, t) => a + (t.nominal || 0), 0);
  const saldoTotal = users
    .filter((u) => u.role !== 'admin')
    .reduce((a, u) => a + (db.kredit?.[u.id]?.saldo || 0), 0);
  const terpakaiTotal = users
    .filter((u) => u.role !== 'admin')
    .reduce((a, u) => a + (db.kredit?.[u.id]?.terpakai || 0), 0);
  const langgananAktif = users.filter((u) => {
    const l = db.langganan?.[u.id];
    return !!l && l.aktif && (!l.sampai || new Date(l.sampai).getTime() > nowMs);
  }).length;
  const pesan = db.komunitas?.pesan?.length || 0;
  const grup = db.komunitas?.grup?.length || 0;
  const komisi = Object.values(db.affiliate || {}).reduce((a, x) => a + (x.komisi || 0), 0);

  const jenjang = proyek.reduce((acc, p) => {
    const k = p.jenjang || 'S1';
    acc[k] = (acc[k] || 0) + 1;
    return acc;
  }, {});

  const trxTerbaru = [...trx].sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 6);
  const userTerbaru = [...users].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)).slice(0, 6);
  const proyekTerbaru = [...proyek].sort((a, b) => new Date(b.diperbarui || b.dibuat || 0) - new Date(a.diperbarui || a.dibuat || 0)).slice(0, 5);
  const namaUser = (id) => users.find((u) => u.id === id)?.nama || id;

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Pengguna" nilai={users.length} sub={`${adminCount} admin · ${users.length - adminCount} member`} ikon="users-round" warna="biru" />
        <StatCard label="Proyek" nilai={proyek.length} sub={`S1 ${jenjang.S1 || 0} · S2 ${jenjang.S2 || 0} · S3 ${jenjang.S3 || 0}`} ikon="file-text" warna="ungu" />
        <StatCard label="Pendapatan" nilai={rp(pendapatan)} sub={`${trx.filter((t) => t.status === 'berhasil').length} transaksi berhasil`} ikon="credit-card" warna="hijau" />
        <StatCard label="Langganan Aktif" nilai={langgananAktif} sub={`dari ${users.length} akun`} ikon="calendar-days" warna="emas" />
        <StatCard label="Kredit Beredar" nilai={saldoTotal.toLocaleString('id-ID')} sub={`terpakai ${terpakaiTotal.toLocaleString('id-ID')}`} ikon="wallet" warna="teal" />
        <StatCard label="Grup Diskusi" nilai={grup} sub={`${pesan} pesan terkumpul`} ikon="message-circle" warna="biru" />
        <StatCard label="Komisi Afiliasi" nilai={rp(komisi)} sub={`${Object.keys(db.affiliate || {}).length} mitra`} ikon="user-check" warna="hijau" />
        <StatCard label="Kunjungan" nilai={(db.kunjungan || 0).toLocaleString('id-ID')} sub="penghitung halaman" ikon="chart-line" warna="slate" />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <section className="card-pad">
          <Judul ikon="credit-card" judul="Transaksi Terbaru" sub="6 transaksi terakhir" aksi={<Link href="/dashboard/admin/transaksi" className="text-sm font-semibold text-brand-blue hover:underline">Lihat semua</Link>} />
          <div className="mt-3 overflow-x-auto">
            {trxTerbaru.length ? (
              <table className="table-basic min-w-[520px]">
                <thead>
                  <tr><th>Order</th><th>Pengguna</th><th>Nominal</th><th>Status</th><th>Tanggal</th></tr>
                </thead>
                <tbody>
                  {trxTerbaru.map((t) => (
                    <tr key={t.id}>
                      <td className="font-mono text-xs">{t.orderId || t.id}</td>
                      <td>{namaUser(t.userId)}</td>
                      <td className="whitespace-nowrap">{rp(t.nominal)}</td>
                      <td><Badge warna={t.status === 'berhasil' ? 'hijau' : t.status === 'menunggu' ? 'emas' : t.status === 'refund' ? 'biru' : 'merah'}>{t.status}</Badge></td>
                      <td className="whitespace-nowrap text-muted-fg">{tanggal(t.at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : <Kosong>Belum ada transaksi.</Kosong>}
          </div>
        </section>

        <section className="card-pad">
          <Judul ikon="users-round" judul="Pengguna Terbaru" sub="6 akun terakhir" aksi={<Link href="/dashboard/admin/pengguna" className="text-sm font-semibold text-brand-blue hover:underline">Lihat semua</Link>} />
          <div className="mt-3 overflow-x-auto">
            <table className="table-basic min-w-[420px]">
              <thead><tr><th>Nama</th><th>Peran</th><th>Kredit</th><th>Dibuat</th></tr></thead>
              <tbody>
                {userTerbaru.map((u) => (
                  <tr key={u.id}>
                    <td><div className="font-semibold text-brand-dark">{u.nama}</div><div className="text-xs text-muted-fg">{u.email}</div></td>
                    <td><Badge warna={u.role === 'admin' ? 'ungu' : 'abu'}>{u.role === 'admin' ? 'Admin' : 'Member'}</Badge></td>
                    <td>{(db.kredit?.[u.id]?.saldo ?? 0).toLocaleString('id-ID')}</td>
                    <td className="whitespace-nowrap text-muted-fg">{tanggal(u.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className="card-pad">
        <Judul ikon="file-text" judul="Proyek Terbaru" sub="5 proyek terakhir diperbarui" aksi={<Link href="/dashboard/admin/proyek" className="text-sm font-semibold text-brand-blue hover:underline">Lihat semua</Link>} />
        <div className="mt-3 overflow-x-auto">
          {proyekTerbaru.length ? (
            <table className="table-basic min-w-[560px]">
              <thead><tr><th>Judul</th><th>Pemilik</th><th>Jenjang</th><th>Progres</th><th>Diperbarui</th></tr></thead>
              <tbody>
                {proyekTerbaru.map((p) => (
                  <tr key={p.id}>
                    <td className="max-w-[360px]"><span className="line-clamp-2 font-semibold text-brand-dark">{p.judul}</span></td>
                    <td>{namaUser(p.userId)}</td>
                    <td><Badge warna="biru">{p.jenjang || 'S1'}</Badge></td>
                    <td className="whitespace-nowrap">{progresProyek(p)}%</td>
                    <td className="whitespace-nowrap text-muted-fg">{waktu(p.diperbarui || p.dibuat)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : <Kosong>Belum ada proyek.</Kosong>}
        </div>
      </section>
    </div>
  );
}