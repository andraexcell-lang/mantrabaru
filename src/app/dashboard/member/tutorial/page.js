import Link from 'next/link';
import { TOOLS, GRUP_SIDEBAR } from '@/lib/seed/tools';
import { FITUR } from '@/lib/seed/konten';
import { LANGKAH_SIDANG } from '@/lib/seed/akademik';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Video Tutorial' };

const PANDUAN = [
  { t: 'Mulai dari nol: buat proyek pertama', d: 'Pilih jenjang, metode, dan variabel. Studio otomatis menyusun kerangka Bab I–V.', waktu: '4 menit', alat: 'proyek' },
  { t: 'Generate sub-bab dengan arahan AI', d: 'Tulis arahan spesifik (teori, data, gaya bahasa) agar hasil tidak generik.', waktu: '6 menit', alat: 'studio' },
  { t: 'Cari referensi SINTA & Scopus', d: 'Filter indeks, tahun, bahasa. Ekspor RIS ke Mendeley/Zotero atau CSV ke Excel.', waktu: '5 menit', alat: 'citation' },
  { t: 'Cek plagiasi & baca laporan', d: 'Unggah DOCX/PDF, kecualikan daftar pustaka, unduh laporan PDF setelah selesai.', waktu: '3 menit', alat: 'turnitin' },
  { t: 'Uji kelayakan judul sebelum mengajukan', d: 'Dapatkan skor, kekuatan, gap, dan saran perbaikan judul dalam sekali jalan.', waktu: '2 menit', alat: 'kelayakan-judul' },
  { t: 'Olah data SPSS/SmartPLS/EViews', d: 'Tempel data mentah, pilih alat, dapatkan tabel hasil dan interpretasi.', waktu: '7 menit', alat: 'olah-data' },
  { t: 'Simulasi sidang dengan penguji AI', d: 'Pilih penguji dan gaya. Dapat 5 pertanyaan kritis + rapor 6 aspek.', waktu: '15 menit', alat: 'sidang' },
  { t: 'Ekspor naskah ke DOCX rapi', d: 'Setelan font, spasi, margin, dan sitasi mengikuti pedoman kampus.', waktu: '3 menit', alat: 'studio' },
];

export default function TutorialPage() {
  const fiturIds = new Set((FITUR || []).map((f) => f.id));
  const semuaAlat = GRUP_SIDEBAR.flatMap((g) => g.item).filter((id) => TOOLS[id] && !fiturIds.has(id));

  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{TOOLS.tutorial.ikon} {TOOLS.tutorial.label}</p>
        <h1 className="h-title mt-1 text-2xl">Tutorial & panduan</h1>
        <p className="muted mt-1 text-sm">Panduan langkah demi langkah untuk setiap fitur. Tanpa biaya kredit.</p>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PANDUAN.map((p) => (
          <article key={p.t} className="card card-pad flex flex-col">
            <span className="badge badge-gray w-fit">⏱ {p.waktu}</span>
            <h2 className="h-title mt-2 text-base">{p.t}</h2>
            <p className="muted mt-1 flex-1 text-sm">{p.d}</p>
            <div className="mt-3 flex items-center justify-between">
              <Link href={TOOLS[p.alat]?.href || '/dashboard/member'} className="text-sm font-semibold text-brand-blue">Buka {TOOLS[p.alat]?.label || 'fitur'} →</Link>
              <span className="text-xs text-muted-fg">Tutorial</span>
            </div>
          </article>
        ))}
      </div>

      <section className="card card-pad mb-8">
        <h2 className="h-title text-base">7 langkah menuju sidang</h2>
        <ol className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {LANGKAH_SIDANG.map((l, i) => (
            <li key={l} className="rounded-xl border border-line bg-surface p-3">
              <span className="text-xs font-bold text-brand-blue">LANGKAH {i + 1}</span>
              <p className="mt-1 text-sm font-medium">{l}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="h-title mb-3 text-lg">Panduan per fitur</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {semuaAlat.map((id) => {
            const t = TOOLS[id];
            return (
              <Link key={id} href={t.href} className="card card-pad lift">
                <p className="text-lg">{t.ikon}</p>
                <p className="mt-1 text-sm font-semibold">{t.label}</p>
                <p className="muted mt-1 text-xs">{t.desc}</p>
                <p className="mt-2 text-xs font-semibold text-brand-blue">Baca panduan →</p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}