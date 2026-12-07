import Link from 'next/link';
import Ikon from '@/components/Ikon';
import { BTN_BASE } from '@/lib/kelas.js';

export const metadata = { title: 'Fitur' };

const KARTU = [
  ['sparkles', 'Brainstorming Judul', 'Masukkan satu topik, dapatkan 5 judul penelitian beserta alasan dan metode yang cocok. Pilih satu, dan proyek skripsi langsung dibuat lengkap dengan kerangka Bab I–V.'],
  ['file-text', 'Studio Skripsi', 'Ruang kerja utama dengan editor kaya. Generate per sub-bagian secara berurutan, status Draf AI vs Diterima, dan ekspor ke .docx yang sudah dipetakan ke Word styles.'],
  ['library', 'Referensi Jurnal Otomatis', 'Untuk sub-bab yang membutuhkan rujukan, sistem menarik artikel ilmiah yang valid dari basis data akademik, lalu menyuntikkannya ke hasil AI dan menyusun daftar pustaka APA 7 / IEEE otomatis.'],
  ['book-open', 'Format Kampus Otomatis', 'Unggah panduan kampus sekali. Sistem mengekstrak margin, font, spasi, dan gaya sitasi, lalu menerapkannya pada setiap hasil generate tanpa kamu pikirkan lagi.'],
  ['users', 'Bimbingan Mentor', 'Pilih dosen atau profesor terverifikasi, lihat slot, dan booking sesi 1-on-1 via Google Meet. Pembayaran aman lewat QRIS atau Virtual Account.'],
  ['quote', 'Parafrase & Citation Manager', 'Parafrase akademik untuk teks dari luar dokumen, dan kelola daftar referensi rapi yang bisa langsung disisipkan ke skripsimu.'],
];

export default function FiturPage() {
  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-ai/10 text-ai">Fitur</span>
          <h1 className="mt-4 text-4xl font-heading text-brand-dark md:text-5xl">Dirancang untuk setiap tahap penulisan ilmiah</h1>
          <p className="mt-4 text-lg text-muted-fg">Dari ide awal sampai dokumen siap submit, semuanya menyesuaikan standar kampusmu.</p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {KARTU.map(([ikon, judul, desc]) => (
            <div key={judul} className="rounded-card bg-card p-8 shadow-soft">
              <span className="flex size-12 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue"><Ikon nama={ikon} className="size-6" /></span>
              <h2 className="mt-4 text-xl font-heading text-brand-dark">{judul}</h2>
              <p className="mt-2 text-muted-fg">{desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link className={`${BTN_BASE} bg-brand-blue text-white hover:bg-brand-blue/90 h-12 px-7 text-base`} href="/register">Coba Gratis <Ikon nama="arrow-right" className="size-4" /></Link>
        </div>
      </div>
    </section>
  );
}
