import { BIAYA_KREDIT } from '@/lib/seed/paket.js';
import PageHero from '@/components/PageHero';
import Link from 'next/link';

export const metadata = { title: 'Harga' };

const TABEL = [
  ['Brainstorming judul', 'Gratis 3× / akun', '1 kredit'],
  ['Kelayakan judul', 'Gratis', 'Gratis'],
  ['Generate sub-bab (Bab I–IV)', '—', `${BIAYA_KREDIT.bab_isi} kredit`],
  ['Sub-bab penutup (Bab V)', '—', `${BIAYA_KREDIT.bab_penutup} kredit`],
  ['Lampiran', '—', `${BIAYA_KREDIT.lampiran} kredit`],
  ['Parafrase', '—', '1 kredit'],
  ['Lab revisi / rapihkan', '—', '1 kredit'],
  ['Cari artikel & ebook', 'Gratis', 'Gratis'],
  ['Temukan novelty', '—', '1 kredit'],
  ['Olah data — SPSS / EViews', '—', `${BIAYA_KREDIT.spss} / ${BIAYA_KREDIT.eviews} kredit`],
  ['Olah data — SmartPLS', '—', `${BIAYA_KREDIT.smartpls} kredit`],
  ['Transkripsi audio/video (per 10 menit)', '—', '1 kredit'],
  ['Generate PPT', '—', `${BIAYA_KREDIT.ppt} kredit`],
  ['Simulasi sidang (15 / 30 menit)', '—', `${BIAYA_KREDIT.sidang_15} / ${BIAYA_KREDIT.sidang_30} kredit`],
  ['Artikel SINTA / Scopus', '—', `${BIAYA_KREDIT.artikel_jurnal} kredit`],
  ['Karil UT', '—', `${BIAYA_KREDIT.artikel_jurnal} kredit`],
  ['Cek plagiasi (Turnitin/Drillbit)', '—', `${BIAYA_KREDIT.turnitin} kredit / file`],
];

export default function HargaPage() {
  return (
    <>
      <PageHero eyebrow="Harga" judul="Transparan, per aksi" desc="Anda hanya membayar kredit saat generate benar-benar berhasil. Kredit gagal otomatis dikembalikan." />
      <div className="container-x py-12">
        <div className="card overflow-hidden">
          <table className="table-basic">
            <thead><tr><th>Aksi</th><th>Batas gratis</th><th className="text-right">Biaya</th></tr></thead>
            <tbody>
              {TABEL.map((r) => (
                <tr key={r[0]}><td className="font-medium">{r[0]}</td><td className="text-muted-fg">{r[1]}</td><td className="text-right font-semibold text-brand-blue">{r[2]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/paket" className="btn-primary">Lihat paket</Link>
          <Link href="/refund" className="btn-ghost">Kebijakan refund</Link>
        </div>
      </div>
    </>
  );
}
