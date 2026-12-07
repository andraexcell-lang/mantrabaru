import Link from 'next/link';

export const metadata = {
  title: 'Coba Gratis — Mantra Riset',
  description: 'Pilih alat, isi datanya, dan AI langsung menyusun bagian pertama—tanpa login.',
};

const JENIS = [
  {
    href: '/coba/skripsi?jenis=skripsi', ikon: '🎓', judul: 'Skripsi (S1)',
    desc: 'Buat Bab 1 skripsi lengkap dengan referensi jurnal — gratis, tanpa daftar.',
  },
  {
    href: '/coba/skripsi?jenis=tesis', ikon: '📘', judul: 'Tesis (S2)',
    desc: 'Bab 1 tesis dengan kedalaman analisis setingkat magister.',
  },
  {
    href: '/coba/skripsi?jenis=disertasi', ikon: '📕', judul: 'Disertasi (S3)',
    desc: 'Bab 1 disertasi dengan ketajaman & novelty setingkat doktoral.',
  },
  {
    href: '/coba/artikel-sinta', ikon: '📰', judul: 'Artikel Sinta',
    desc: 'Susun artikel ilmiah berstruktur IMRAD untuk jurnal nasional terakreditasi.',
  },
  {
    href: '/coba/artikel-scopus', ikon: '🌏', judul: 'Artikel Scopus',
    desc: 'Artikel internasional bereputasi dengan dukungan SLR/PRISMA.',
  },
  {
    href: '/coba/cek-referensi', ikon: '🔗', judul: 'Cari Referensi',
    desc: 'Temukan rujukan dari Sinta 1–6 & Scopus Q1–Q4.',
  },
];

export default function CobaPage() {
  return (
    <>
      <section className="hero-grid border-b border-line">
        <div className="container-x py-12 sm:py-16">
          <span className="badge-green">Gratis tanpa daftar</span>
          <h1 className="h-title mt-3 text-3xl sm:text-4xl">Mau buat apa hari ini?</h1>
          <p className="muted mt-3 max-w-2xl">
            Pilih alat, isi datanya, dan AI langsung menyusun bagian pertama—tanpa login.
            Simpan &amp; lanjutkan kapan saja.
          </p>
        </div>
      </section>
      <div className="container-x grid gap-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {JENIS.map((j) => (
          <Link key={j.href} href={j.href} className="card flex flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-lift">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-light text-xl dark:bg-blue-950">{j.ikon}</span>
            <p className="h-title mt-3 text-base">{j.judul}</p>
            <p className="muted mt-1 flex-1">{j.desc}</p>
            <span className="btn-primary btn-sm mt-4 w-full">Mulai</span>
          </Link>
        ))}
      </div>
      <div className="container-x pb-16">
        <div className="card-pad bg-brand-light dark:bg-slate-800">
          <p className="text-sm font-semibold">Hasilmu asli untuk judulmu — bukan contoh orang lain.</p>
          <p className="muted mt-1 text-sm">
            Setiap hasil ditulis dari judul, metode, dan identitas yang kamu isi. Daftar gratis untuk mengunduh &amp; menyimpan hasil.
          </p>
          <Link href="/daftar" className="btn-primary btn-sm mt-3">Daftar gratis</Link>
        </div>
      </div>
    </>
  );
}
