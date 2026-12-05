import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { saldo, riwayat } from '@/lib/kredit';
import { rp, progresProyek, tanggal } from '@/lib/ui';
import { TOOLS, GRUP_SIDEBAR } from '@/lib/seed/tools';
import { PAKET } from '@/lib/seed/paket';
import { FITUR } from '@/lib/seed/konten';

export const dynamic = 'force-dynamic';

export const metadata = { title: { absolute: 'Mantra Riset — Dari skripsi sampai artikel jurnal — lebih cepat, kredibel, sesuai standar akademik.' } };

function Stat({ label, nilai, sub }) {
  return (
    <div className="card p-4">
      <p className="muted text-xs">{label}</p>
      <p className="h-title mt-1 text-2xl">{nilai}</p>
      {sub && <p className="muted mt-0.5 text-xs">{sub}</p>}
    </div>
  );
}

export default async function BerandaDasbor() {
  const user = await getCurrentUser();
  const db = getDb();
  const proyekSaya = db.proyek.filter((p) => p.userId === user.id);
  const langganan = db.langganan?.[user.id] || null;
  const paket = langganan ? PAKET[langganan.paketId] : null;
  const saldoKredit = saldo(user.id);
  const ledger = riwayat(user.id, 5);
  const semuaSub = proyekSaya.flatMap((p) => (p.bab || []).flatMap((b) => b.sub || []));
  const diterima = semuaSub.filter((s) => s.status === 'diterima').length;
  const kata = semuaSub.reduce((n, s) => n + String(s.konten || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length, 0);
  const affiliate = db.affiliate?.[user.id] || null;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Kartu sambutan */}
      <section className="card relative overflow-hidden p-6 md:p-8">
        <div className="absolute inset-0 hero-grid opacity-60" />
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">Selamat datang kembali</p>
            <h1 className="h-title mt-1 text-2xl md:text-3xl">Halo, {user.panggilan || user.nama} 👋</h1>
            <p className="muted mt-2 max-w-xl text-sm">
              Lanjutkan naskah, konsultasikan metodologi, atau cek plagiasi. Semua alat riset ada di satu tempat.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/dashboard/member/studio" className="btn-primary btn-sm">🏗️ Buka Studio</Link>
              <Link href="/dashboard/member/asisten" className="btn-dark btn-sm">✨ Tanya AI</Link>
              <Link href="/dashboard/member/turnitin" className="btn-ghost btn-sm">🛡️ Cek Plagiasi</Link>
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-card p-4 text-sm shadow-soft">
            <p className="muted text-xs">Paket aktif</p>
            <p className="h-title text-lg">{paket ? `${paket.nama} ${paket.durasi}` : 'Belum berlangganan'}</p>
            <p className="muted mt-1 text-xs">
              {langganan ? `Berlaku s.d. ${tanggal(langganan.sampai)}` : 'Pilih paket untuk membuka semua fitur'}
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span className="badge-gold">🪙 {saldoKredit} kredit</span>
              <Link href="/dashboard/member/billing" className="btn-primary btn-sm">Top up</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Statistik */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Proyek penelitian" nilai={proyekSaya.length} sub="skripsi · tesis · disertasi" />
        <Stat label="Sub-bab diterima" nilai={`${diterima}/${semuaSub.length}`} sub="status disetujui" />
        <Stat label="Kata tersusun" nilai={kata.toLocaleString('id-ID')} sub="akumulasi seluruh naskah" />
        <Stat label="Kredit terpakai" nilai={db.kredit[user.id]?.terpakai || 0} sub={`saldo ${saldoKredit} kredit`} />
      </section>

      {/* Lanjutkan proyek */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="h-title text-lg">Lanjutkan proyek</h2>
          <Link href="/dashboard/member/proyek" className="text-sm font-semibold text-brand-blue">Semua proyek →</Link>
        </div>
        {proyekSaya.length === 0 ? (
          <div className="card-pad text-sm">
            <p className="muted">Belum ada proyek. Mulai dari memilih judul atau buat proyek baru.</p>
            <Link href="/dashboard/member/proyek-baru" className="btn-primary btn-sm mt-3">+ Proyek Baru</Link>
          </div>
        ) : (
          <div className="grid gap-3 lg:grid-cols-3">
            {proyekSaya.slice(0, 3).map((p) => {
              const progres = progresProyek(p);
              return (
                <Link key={p.id} href={`/dashboard/member/studio/${p.id}`} className="card lift p-4">
                  <div className="flex items-start justify-between gap-2">
                    <span className="badge-blue">{p.jenis} · {p.jenjang}</span>
                    <span className="muted text-xs">{progres}%</span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm font-semibold leading-6">{p.judul}</p>
                  <p className="muted mt-1 text-xs">{p.metode} · {p.kampus}</p>
                  <div className="mt-3 h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                    <div className="h-2 rounded-full bg-brand-blue" style={{ width: `${progres}%` }} />
                  </div>
                  <p className="muted mt-2 text-xs">Diperbarui {tanggal(p.diperbarui)}</p>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Semua alat */}
      <section className="space-y-5">
        <h2 className="h-title text-lg">Semua fitur</h2>
        {GRUP_SIDEBAR.map((grup) => (
          <div key={grup.id}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{grup.label}</p>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {grup.item.map((k) => {
                const t = TOOLS[k];
                if (!t) return null;
                return (
                  <Link key={k} href={t.href} className="card lift flex items-start gap-3 p-3">
                    <span className="text-xl leading-6">{t.ikon}</span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 text-sm font-semibold">
                        {t.label}
                        {t.hot && <span className="badge-red">HOT</span>}
                      </span>
                      <span className="muted mt-0.5 block text-xs leading-5">{t.desc}</span>
                      <span className="mt-1 block text-[11px] font-semibold text-brand-blue">
                        {typeof t.kredit === 'number' ? (t.kredit === 0 ? 'Gratis' : `${t.kredit} kredit`) : `${t.kredit} kredit`}
                      </span>
                    </span>
                  </Link>
                );
              })}
              <Link href="/dashboard/member/proyek-baru" className="card lift flex items-start gap-3 p-3">
                <span className="text-xl leading-6">➕</span>
                <span>
                  <span className="block text-sm font-semibold">Proyek Baru</span>
                  <span className="muted mt-0.5 block text-xs leading-5">Kerangka Bab I–V otomatis.</span>
                  <span className="mt-1 block text-[11px] font-semibold text-brand-blue">Gratis</span>
                </span>
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* Aktivitas + affiliate */}
      <section className="grid gap-3 lg:grid-cols-3">
        <div className="card-pad lg:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="h-title text-base">Aktivitas kredit terakhir</h2>
            <Link href="/dashboard/member/kredit" className="text-xs font-semibold text-brand-blue">Riwayat lengkap →</Link>
          </div>
          <ul className="divide-y divide-line text-sm">
            {ledger.map((l) => (
              <li key={l.id} className="flex items-start justify-between gap-3 py-2.5">
                <div>
                  <p className="font-medium">{l.ket}</p>
                  <p className="muted text-xs">{tanggal(l.at, { jam: true })}</p>
                </div>
                <span className={l.delta >= 0 ? 'badge-green' : 'badge-gold'}>{l.delta >= 0 ? '+' : ''}{l.delta}</span>
              </li>
            ))}
            {ledger.length === 0 && <li className="muted py-3 text-xs">Belum ada aktivitas.</li>}
          </ul>
        </div>
        <div className="card-pad">
          <h2 className="h-title text-base">Program affiliate</h2>
          <p className="muted mt-1 text-xs">Bagikan kode referral, dapat komisi 10% dari setiap pembelian.</p>
          <p className="mt-3 h-title text-2xl text-brand-blue">{affiliate ? rp(affiliate.saldo) : 'Rp 0'}</p>
          <p className="muted text-xs">saldo komisi</p>
          <p className="mt-2 text-xs">Kode: <span className="font-mono font-semibold">{affiliate?.kode || '-'}</span></p>
          <Link href="/dashboard/member/affiliate" className="btn-ghost btn-sm mt-3 w-full">Kelola affiliate</Link>
        </div>
      </section>

      {/* Rekomendasi fitur unggulan */}
      <section>
        <h2 className="mb-3 h-title text-lg">Fitur unggulan</h2>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {FITUR.slice(0, 8).map((f) => (
            <div key={f.id} className="card p-4">
              <span className="text-xl">{f.ikon}</span>
              <p className="mt-1 text-sm font-semibold">{f.judul}</p>
              <p className="muted mt-1 text-xs leading-5">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}