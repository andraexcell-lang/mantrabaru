import Link from 'next/link';
import Ikon from '@/components/Ikon';
import { BTN } from '@/lib/kelas.js';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Karil UT' };

const PANDUAN = [
  ['Sistematika', 'Judul · Identitas · Abstrak & kata kunci · Pendahuluan · Metode · Hasil dan Pembahasan · Simpulan dan Saran · Daftar Pustaka'],
  ['Format', 'Times New Roman 12 pt, spasi 1,5, A4, margin 2,5 cm, menjorok 1 cm, nomor halaman di bawah tengah'],
  ['Panjang', '10–20 halaman (di luar Daftar Pustaka) — ikuti arahan pembimbingmu'],
  ['Abstrak', 'Bahasa Indonesia, 1 paragraf 150–200 kata, 3–5 kata kunci urut abjad; versi Inggris opsional'],
  ['Penulis', 'Mahasiswa sebagai penulis pertama, tutor/pembimbing kedua, tanpa gelar'],
  ['Rujukan', 'Minimal 10 sumber, sedikitnya 5 artikel jurnal terbitan 5 tahun terakhir, gaya APA'],
];

export default function KarilPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <img src="/ut/logo.png" alt="" width="44" height="44" aria-hidden="true" className="shrink-0 object-contain" />
          <div>
            <h1 className="font-heading text-xl text-brand-dark">Karil UT</h1>
            <p className="mt-0.5 text-sm text-muted-fg">Karya Ilmiah (artikel ilmiah) Universitas Terbuka · MKWI4560</p>
          </div>
        </div>
      </div>
      <div className="rounded-card border-kotak border-line bg-card shadow-soft flex flex-col items-center gap-3 p-10 text-center">
        <img src="/ut/logo.png" alt="" width="48" height="48" aria-hidden="true" className="shrink-0 object-contain" />
        <div>
          <p className="font-heading text-brand-dark">Belum ada Karil</p>
          <p className="mt-1 text-sm text-muted-fg">Tulis Karil-mu langsung dengan sistematika &amp; format Panduan Karil UT — tanpa memilih jurnal tujuan.</p>
        </div>
        <Link href="/dashboard/member/karil/baru" className={`${BTN} h-11 px-5 py-2`}>Buat Karil <Ikon nama="arrow-right" className="size-4" /></Link>
      </div>
      <section className="rounded-xl border border-line bg-card p-4">
        <div className="flex items-center gap-2"><Ikon nama="book-open-check" className="size-4 text-brand-blue" /><h2 className="font-heading text-sm text-brand-dark">Mengikuti Panduan Karil UT (MKWI4560)</h2></div>
        <dl className="mt-3 space-y-1.5 text-xs leading-relaxed">
          {PANDUAN.map(([dt, dd]) => (
            <div key={dt} className="grid gap-x-3 sm:grid-cols-[88px_1fr]">
              <dt className="font-semibold text-brand-dark">{dt}</dt>
              <dd className="text-muted-fg">{dd}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-[11px] leading-relaxed text-muted">Kelulusan Karil ditentukan pembimbing (nilai minimal 75) dan kemiripan Turnitin maksimal 30%. Unggah naskah final ke kelas Karil di e-learning UT setelah disetujui pembimbing.</p>
      </section>
    </div>
  );
}
