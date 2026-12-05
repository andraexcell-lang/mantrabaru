import Link from 'next/link';
import { PAKET, TOPUP, BIAYA_KREDIT, SKEMA_KREDIT_BAB } from '@/lib/seed/paket.js';
import { PricingTable } from '@/components/Bits';
import PageHero from '@/components/PageHero';
import { rp } from '@/lib/ui.js';

export const metadata = { title: 'Paket & Harga' };

export default function PaketPage() {
  return (
    <>
      <PageHero eyebrow="Paket" judul="Pilih paket yang tepat" desc="Mahasiswa untuk S1, Profesor untuk tesis/disertasi & artikel SINTA/Scopus, University untuk institusi." />
      <div className="container-x space-y-14 py-12">
        <section>
          <h2 className="h-title mb-5 text-2xl">Mahasiswa — Skripsi S1</h2>
          <PricingTable paket={PAKET} hanyaTier="mahasiswa" ke="/daftar" />
        </section>
        <section>
          <h2 className="h-title mb-5 text-2xl">Profesor — Tesis, Disertasi & Artikel</h2>
          <PricingTable paket={PAKET} hanyaTier="profesor" ke="/daftar" />
        </section>
        <section>
          <h2 className="h-title mb-5 text-2xl">University — Institusi</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {Object.values(PAKET).filter((p) => p.tier === 'university').map((p) => (
              <div key={p.id} className="card flex flex-col p-6">
                <p className="badge-blue mb-2 w-fit">{p.akun} akun · 1 tahun</p>
                <p className="h-title text-2xl">{rp(p.harga)}</p>
                <p className="muted mt-1 text-xs line-through">{rp(p.hargaCoret)}</p>
                <p className="mt-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">🪙 {p.kredit.toLocaleString('id-ID')} kredit</p>
                <ul className="mt-4 flex-1 space-y-2">
                  {p.fitur.map((f) => <li key={f} className="flex gap-2 text-sm text-muted-fg"><span className="text-brand-blue">✓</span>{f}</li>)}
                </ul>
                <Link href="/kontak" className="btn-ghost mt-5">Minta penawaran</Link>
              </div>
            ))}
          </div>
        </section>
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="card-pad">
            <h2 className="h-title mb-4 text-xl">Top-up & perpanjangan</h2>
            <ul className="space-y-3">
              {TOPUP.map((t) => (
                <li key={t.id} className="flex items-center justify-between rounded-xl border border-line p-4">
                  <span className="text-sm font-medium">{t.nama}{t.maks ? ` (maks ${t.maks}×)` : ''}</span>
                  <span className="font-bold">{rp(t.harga)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card-pad">
            <h2 className="h-title mb-4 text-xl">Biaya kredit per aksi</h2>
            <table className="table-basic">
              <tbody>
                {[['Generate sub-bab (Bab isi)', BIAYA_KREDIT.bab_isi], ['Sub-bab penutup', BIAYA_KREDIT.bab_penutup], ['Lampiran', BIAYA_KREDIT.lampiran], ['Artikel jurnal (SINTA/Scopus)', BIAYA_KREDIT.artikel_jurnal], ['Cek plagiasi Turnitin', BIAYA_KREDIT.turnitin], ['Generate PPT', BIAYA_KREDIT.ppt], ['Simulasi sidang 15 / 30 menit', `${BIAYA_KREDIT.sidang_15} / ${BIAYA_KREDIT.sidang_30}`], ['Parafrase / brainstorming / revisi', BIAYA_KREDIT.parafrase]].map(([a, b]) => (
                  <tr key={a}><td>{a}</td><td className="text-right font-semibold">{b} kredit</td></tr>
                ))}
              </tbody>
            </table>
            <p className="muted mt-4">Total Bab I–V ≈ {SKEMA_KREDIT_BAB.reduce((n, b) => n + b.kredit, 0)} kredit.</p>
          </div>
        </section>
      </div>
    </>
  );
}
