import { getDb } from '@/lib/db.js';
import { rp } from '@/lib/ui.js';
import { StatCard, Judul, Badge, Kosong } from '@/components/AdminUi';
import { adminSimpanInfo } from '@/server/actions/admin';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin — Pengaturan' };

export default async function AdminPengaturanPage() {
  const db = getDb();
  const info = db.infoUpdate || {};

  const hitung = [
    ['Pengguna', (db.users || []).length],
    ['Proyek', (db.proyek || []).length],
    ['Transaksi', (db.transaksi || []).length],
    ['Voucher', (db.voucher || []).length],
    ['Entri Kredit', (db.ledger || []).length],
    ['Pesan Komunitas', (db.komunitas?.pesan || []).length],
    ['Afiliator', Object.keys(db.affiliate || {}).length],
    ['Kunci API', (db.apiKeys || []).length],
  ];
  const pendapatan = (db.transaksi || []).filter((t) => t.status === 'berhasil').reduce((a, t) => a + (t.nominal || 0), 0);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Info Update" nilai={info.aktif ? 'Aktif' : 'Nonaktif'} sub={`versi ${info.versi || '—'}`} ikon="sliders-horizontal" warna={info.aktif ? 'hijau' : 'merah'} />
        <StatCard label="Pendapatan" nilai={rp(pendapatan)} sub="transaksi berhasil" ikon="chart-line" warna="emas" />
        <StatCard label="Total Pengguna" nilai={(db.users || []).length} ikon="users-round" warna="biru" />
        <StatCard label="Total Proyek" nilai={(db.proyek || []).length} ikon="file-text" warna="ungu" />
      </div>

      <section className="card-pad">
        <Judul ikon="sliders-horizontal" judul="Info Update" sub="Pesan pemeliharaan/pemberitahuan yang tampil sekali per versi ke pengguna." />
        <form action={adminSimpanInfo} className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="flex items-center gap-2 sm:col-span-2">
            <input name="aktif" type="checkbox" defaultChecked={info.aktif !== false} className="size-4 rounded border-line" />
            <span className="text-sm font-medium text-brand-dark">Tampilkan Info Update</span>
          </label>
          <label className="block">
            <span className="label">Judul</span>
            <input name="judul" defaultValue={info.judul || ''} placeholder="✅ Pemeliharaan Selesai" className="field" />
          </label>
          <label className="block">
            <span className="label">Versi</span>
            <input name="versi" defaultValue={info.versi || ''} placeholder="mis. 1791392434119" className="field" />
          </label>
          <label className="block sm:col-span-2">
            <span className="label">Pesan</span>
            <textarea name="pesan" rows="4" defaultValue={info.pesan || ''} className="field" />
          </label>
          <label className="block sm:col-span-2">
            <span className="label">URL Video (opsional)</span>
            <input name="videoUrl" defaultValue={info.videoUrl || ''} placeholder="https://…" className="field" />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" className="btn-primary btn-sm">Simpan Pengaturan</button>
            <span className="ml-3 text-xs text-muted-fg">Ubah versi untuk memunculkan kembali popup ke semua perangkat.</span>
          </div>
        </form>
      </section>

      <section className="card overflow-hidden">
        <div className="border-b border-line px-4 py-3">
          <Judul ikon="chart-column" judul="Ringkasan Data Replika" sub="Isi basis data (.data/db.json) saat ini." />
        </div>
        <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {hitung.map(([label, nilai]) => (
            <div key={label} className="bg-card p-4">
              <div className="text-xs uppercase tracking-wide text-muted">{label}</div>
              <div className="mt-1 font-heading text-xl font-extrabold text-brand-dark">{(nilai || 0).toLocaleString('id-ID')}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="card-pad">
        <Judul ikon="shield-check" judul="Catatan Operasional" />
        {Object.keys(db.infoUpdate || {}).length ? null : <Kosong>Info Update belum diatur.</Kosong>}
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-fg">
          <Badge warna={info.aktif ? 'hijau' : 'abu'}>infoUpdate {info.aktif ? 'aktif' : 'nonaktif'}</Badge>
          <Badge warna="biru">versi {info.versi || '—'}</Badge>
          <span>Perubahan tersimpan langsung ke <code>.data/db.json</code> — tidak perlu rebuild, cukup refresh.</span>
        </div>
      </section>
    </div>
  );
}
