import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { ringkasanKredit, riwayat } from '@/lib/kredit';
import { rp, tanggal } from '@/lib/ui';
import { BIAYA_KREDIT, SKEMA_KREDIT_BAB, TOPUP, PAKET_MAHASISWA_PROMO } from '@/lib/seed/paket';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Riwayat Kredit' };

const AMBANG_MENIPIS = 10;

function tanggalPanjang(iso) {
  if (!iso) return '-';
  return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default async function KreditPage() {
  const user = await getCurrentUser();
  const db = getDb();
  const k = ringkasanKredit(user.id);
  const langganan = db.langganan?.[user.id] || null;
  const ledger = riwayat(user.id, 100);
  const topup = TOPUP.find((t) => t.id === 'topup_kecil') || { nama: 'Top-up 50 kredit + 15 hari', harga: 29000, kredit: 50, hari: 15 };
  const total = k.total || 0;
  const terpakai = k.terpakai || 0;
  const admin = !!k.admin;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="h-title text-2xl">Sisa Kredit</h1>
          <p className="muted mt-1 text-sm">Kredit dipotong sekali per bab. Sub-bab berikutnya di bab yang sama tidak menambah biaya.</p>
        </div>
        {admin ? (
          <span className="rounded-lg bg-brand-gold/15 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-gold">Akun Admin</span>
        ) : (
          <Link href="/dashboard/member/billing" className="btn-primary btn-sm">Top-up kredit</Link>
        )}
      </div>

      {/* Kartu saldo utama (teks persis live) */}
      <div className="card-pad">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-muted-fg">SISA KREDIT</p>
            <p className="h-title mt-1 text-5xl text-brand-blue">{admin ? '∞' : (k.saldo ?? 0)}</p>
            {admin ? (
              <>
                <p className="mt-1 inline-flex rounded px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-white bg-brand-gold">ADMIN</p>
                <p className="muted mt-1 text-sm">Bebas kredit — saldo tidak pernah dipotong.</p>
                <p className="muted text-sm">Bebas langganan — masa aktif tanpa batas.</p>
              </>
            ) : (
              <>
                <p className="muted mt-1 text-sm">Terpakai {terpakai} dari {total} kredit</p>
                <p className="muted text-sm">Aktif sampai {tanggalPanjang(langganan?.sampai)}</p>
              </>
            )}
          </div>
          <div className="w-full max-w-xs rounded-xl border border-line bg-surface p-4 dark:bg-slate-800/50">
            {admin ? (
              <>
                <p className="text-sm font-semibold">Akun Admin — tanpa batas</p>
                <p className="muted mt-0.5 text-xs">Langganan aktif selamanya & kredit tidak pernah dipotong atau ditolak.</p>
                <Link href="/dashboard/member/proyek-baru" className="btn-primary btn-sm mt-2 w-full">Mulai proyek baru</Link>
              </>
            ) : (
              <>
                <p className="text-sm font-semibold">Top-up 50 kredit + 15 hari</p>
                <p className="muted mt-0.5 text-xs">Berlaku juga memperpanjang masa aktif 15 hari.</p>
                <p className="mt-2 text-lg font-bold text-brand-blue">{rp(topup.harga)}</p>
                <Link href="/dashboard/member/billing" className="btn-primary btn-sm mt-2 w-full">Tambah kredit</Link>
              </>
            )}
          </div>
        </div>
        {!admin && k.saldo <= AMBANG_MENIPIS && (
          <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-800 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200">
            <strong>Kredit menipis.</strong> Tambah kredit agar proses generate tidak terhenti di tengah bab.
          </div>
        )}
      </div>

      {/* Bar rincian aktivitas */}
      <div className="card-pad mt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="h-title text-base">Rincian Aktivitas</h2>
          <p className="muted text-[11px]">Kredit dipotong SEKALI per bab — sub-bab berikutnya di bab yang sama tidak menambah biaya.</p>
        </div>
        <div className="mt-3 max-h-[440px] overflow-auto scroll-thin">
          <table className="table-basic">
            <thead><tr><th>Aktivitas</th><th className="whitespace-nowrap">Tanggal</th><th className="text-right">Kredit</th></tr></thead>
            <tbody>
              {ledger.map((l) => (
                <tr key={l.id}>
                  <td>
                    <p className="text-sm">{l.ket}</p>
                    <span className={l.delta > 0 ? 'badge-green' : 'badge-gray'}>{l.jenis === 'kredit_masuk' ? 'kredit masuk' : l.jenis === 'refund' ? 'refund' : 'pemakaian'}</span>
                  </td>
                  <td className="muted whitespace-nowrap text-xs">{tanggal(l.at, { jam: true })}</td>
                  <td className={`text-right font-semibold ${l.delta > 0 ? 'text-emerald-600' : 'text-slate-600 dark:text-slate-300'}`}>{l.delta > 0 ? '+' : ''}{l.delta}</td>
                </tr>
              ))}
              {ledger.length === 0 && <tr><td colSpan={3} className="muted text-sm">Belum ada aktivitas.</td></tr>}
            </tbody>
          </table>
        </div>
        <p className="muted mt-2 text-[11px]">Pedoman kampus: +{BIAYA_KREDIT.pedoman} kredit sekali per proyek. Perkaya &amp; Ringkas isi gratis.</p>
      </div>

      {/* Tarif & skema */}
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="card-pad">
          <h2 className="h-title text-base">Tarif per aksi</h2>
          <table className="table-basic mt-2">
            <tbody>
              <tr><td>Generate Bab I–IV (sekali per bab)</td><td className="text-right font-semibold">{BIAYA_KREDIT.bab_isi} kredit</td></tr>
              <tr><td>Generate Bab V Penutup</td><td className="text-right font-semibold">{BIAYA_KREDIT.bab_penutup} kredit</td></tr>
              <tr><td>Lampiran</td><td className="text-right font-semibold">{BIAYA_KREDIT.lampiran} kredit</td></tr>
              <tr><td>Pedoman kampus (sekali per proyek)</td><td className="text-right font-semibold">+{BIAYA_KREDIT.pedoman} kredit</td></tr>
              <tr><td>Pertanyaan Sidang</td><td className="text-right font-semibold">{BIAYA_KREDIT.pertanyaan_sidang} kredit</td></tr>
              <tr><td>Generate PPT</td><td className="text-right font-semibold">{BIAYA_KREDIT.ppt} kredit</td></tr>
              <tr><td>Perkaya &amp; Ringkas isi</td><td className="text-right font-semibold text-emerald-600">GRATIS</td></tr>
            </tbody>
          </table>
        </div>
        <div className="card-pad">
          <h2 className="h-title text-base">Skema skripsi Bab I–V</h2>
          <table className="table-basic mt-2">
            <thead><tr><th>Bab</th><th>Sub-bab</th><th className="text-right">Kredit/bab</th></tr></thead>
            <tbody>
              {SKEMA_KREDIT_BAB.map((b) => (
                <tr key={b.bab}><td>{b.bab}</td><td>{b.sub ? `${b.sub} sub-bab` : '—'}</td><td className="text-right">{b.kredit}</td></tr>
              ))}
              <tr><td className="font-semibold">Total</td><td>—</td><td className="text-right font-semibold">{SKEMA_KREDIT_BAB.reduce((n, b) => n + b.kredit, 0)}</td></tr>
            </tbody>
          </table>
          <div className="mt-3 rounded-xl border border-brand-blue/30 bg-brand-light p-3 text-xs dark:bg-slate-800">
            <p className="font-semibold text-brand-blue">{PAKET_MAHASISWA_PROMO.nama} — {rp(PAKET_MAHASISWA_PROMO.harga)}</p>
            <p className="muted mt-0.5">{PAKET_MAHASISWA_PROMO.kredit} kredit · {PAKET_MAHASISWA_PROMO.hari} hari · bayar sekali via {PAKET_MAHASISWA_PROMO.metode}</p>
            <Link href="/dashboard/member/billing" className="btn-dark btn-sm mt-2">Aktifkan &amp; Tulis Penuh</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
