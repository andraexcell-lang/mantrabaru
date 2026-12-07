import Link from 'next/link';
import Ikon from '@/components/Ikon';
import AkordeonRiset from '@/components/AkordeonRiset';
import InteraksiPublik from '@/components/InteraksiPublik';

export const metadata = { title: "Harga" };

const FAQ_A = [
  { q: "Apa beda paket Mahasiswa dan Profesor?", a: "Paket Mahasiswa Rp 109.000/bulan (110 kredit) untuk skripsi S1. Paket Profesor Rp 159.000/bulan (160 kredit) untuk skripsi, tesis, disertasi, dan artikel jurnal SINTA/Scopus. Keduanya bisa dipakai menulis bab, parafrase, cek plagiasi, menyusun PPT, dan simulasi sidang dengan kredit yang sama." },
  { q: "Apakah ada auto-charge?", a: "Tidak ada auto-charge. Pembayaran bersifat manual dan final untuk periode berjalan, tanpa perpanjangan otomatis. Kamu bisa berhenti berlangganan kapan saja dan tidak akan ditagih ulang tanpa memulai pembayaran baru." },
  { q: "Bagaimana paket University?", a: "Paket University untuk kampus/fakultas: tersedia 20, 50, atau 100 akun dengan durasi 1 tahun, mencakup semua fitur Profesor, pengelolaan banyak akun mahasiswa/dosen, dashboard admin institusi, serta prioritas dukungan dan pendampingan. Harga khusus institusi — hubungi tim lewat halaman Kontak." },
];

export default function Page() {
  return (
    <>
      <InteraksiPublik />
      <section className="py-20">
        <div className="mx-auto mb-14 max-w-2xl px-4 text-center">
          <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-accent/10 text-accent">
            {"Harga"}
          </span>
          <h1 className="mt-4 text-4xl font-heading text-brand-dark md:text-5xl">
            {"Harga yang adil untuk setiap peneliti"}
          </h1>
          <p className="mt-4 text-lg text-muted-fg">
            {"Mulai gratis selamanya. Pilih Mahasiswa, Profesor, atau University sesuai kebutuhanmu."}
          </p>
        </div>
        <div className="mx-auto w-full max-w-[1340px] space-y-14 px-4 sm:px-6 lg:px-8">
          <section>
            <div className="mb-5 flex items-center justify-center gap-2">
              <Ikon nama="graduation-cap" className="size-5 text-brand-blue" />
              <h3 className="font-heading text-xl text-brand-dark">
                {"Paket Mahasiswa"}
              </h3>
              <span className="text-sm text-muted-fg">
                {"— fitur inti penulisan"}
              </span>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              <div role="button" tabIndex="0" aria-pressed="false" className="flex cursor-pointer flex-col rounded-card bg-card p-6 shadow-soft transition-all ring-1 ring-line hover:ring-brand-blue/40">
                <div className="mb-2 flex h-6 items-center">
                </div>
                <div className="text-xs font-semibold uppercase tracking-wide text-muted-fg">
                  {"Bulanan"}
                </div>
                <div className="mt-2 flex flex-wrap items-end gap-x-1.5">
                  <span className="font-heading text-3xl text-brand-dark">
                    {"Rp 109.000"}
                  </span>
                  <span className="mb-1 text-xs text-muted-fg">
                    {"/ "}
                    {"bulan"}
                  </span>
                </div>
                <div className="mt-4 rounded-xl border border-brand-blue/15 bg-brand-blue/5 p-4">
                  <div className="whitespace-nowrap font-heading text-xl text-brand-dark">
                    {"100"}
                    {" + "}
                    {"10"}
                    {" bonus "}
                    <span className="text-sm font-normal text-muted-fg">
                      {"kredit"}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                    <Ikon nama="file-text" className="size-4 shrink-0" />
                    {" ≈ "}
                    {"4"}
                    {" skripsi lengkap (Bab 1–5)"}
                  </div>
                  <div className="mt-1 text-xs text-muted-fg">
                    {"bila kreditnya hanya dipakai menulis bab — parafrase, cek plagiasi, PPT & simulasi sidang memakai kredit yang sama"}
                  </div>
                </div>
                <ul className="mt-4 flex-1 space-y-2">
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Skripsi lengkap Bab 1–5"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Unduh Word & Generate PPT"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Parafrase Bab 1–5"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Sitasi otomatis"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Lab Revisi"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Generate pertanyaan sidang"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Simulasi Sidang dengan AI"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Cek Turnitin (plagiarisme)"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Grup WA konsultasi selamanya"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Mantra Word + jatah AI harian"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2 mt-3 border-t border-line pt-3">
                    <Ikon nama="lock" className="mt-0.5 size-4 shrink-0 text-muted" />
                    <span className="text-xs leading-tight text-muted-fg">
                      {"Tesis, Disertasi & Artikel Jurnal"}
                    </span>
                  </li>
                </ul>
                <div className="mt-5">
                  <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 border border-line-kuat bg-card text-brand-dark hover:bg-secondary h-11 px-5 py-2 w-full">
                    {"Bayar Sekarang"}
                    <Ikon nama="arrow-right" className="size-4" />
                  </button>
                </div>
              </div>
              <div role="button" tabIndex="0" aria-pressed="true" className="flex cursor-pointer flex-col rounded-card bg-card p-6 shadow-soft transition-all ring-2 ring-brand-blue">
                <div className="mb-2 flex h-6 items-center">
                  <span className="inline-flex items-center gap-1 rounded-chip bg-brand-blue/10 px-2.5 py-1 text-xs font-semibold text-brand-blue">
                    <Ikon nama="star" className="size-3.5 fill-brand-blue" />
                    {" Populer"}
                  </span>
                </div>
                <div className="text-xs font-semibold uppercase tracking-wide text-muted-fg">
                  {"3 Bulan"}
                </div>
                <div className="mt-2 flex flex-wrap items-end gap-x-1.5">
                  <span className="font-heading text-3xl text-brand-dark">
                    {"Rp 299.000"}
                  </span>
                  <span className="mb-1 text-xs text-muted-fg">
                    {"/ "}
                    {"3 bulan"}
                  </span>
                </div>
                <div className="mt-4 rounded-xl border border-brand-blue/15 bg-brand-blue/5 p-4">
                  <div className="whitespace-nowrap font-heading text-xl text-brand-dark">
                    {"300"}
                    {" + "}
                    {"65"}
                    {" bonus "}
                    <span className="text-sm font-normal text-muted-fg">
                      {"kredit"}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                    <Ikon nama="file-text" className="size-4 shrink-0" />
                    {" ≈ "}
                    {"13"}
                    {" skripsi lengkap (Bab 1–5)"}
                  </div>
                  <div className="mt-1 text-xs text-muted-fg">
                    {"bila kreditnya hanya dipakai menulis bab — parafrase, cek plagiasi, PPT & simulasi sidang memakai kredit yang sama"}
                  </div>
                </div>
                <ul className="mt-4 flex-1 space-y-2">
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Skripsi lengkap Bab 1–5"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Unduh Word & Generate PPT"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Parafrase Bab 1–5"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Sitasi otomatis"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Lab Revisi"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Generate pertanyaan sidang"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Simulasi Sidang dengan AI"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Cek Turnitin (plagiarisme)"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Grup WA konsultasi selamanya"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Mantra Word + jatah AI harian"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2 mt-3 border-t border-line pt-3">
                    <Ikon nama="lock" className="mt-0.5 size-4 shrink-0 text-muted" />
                    <span className="text-xs leading-tight text-muted-fg">
                      {"Tesis, Disertasi & Artikel Jurnal"}
                    </span>
                  </li>
                </ul>
                <div className="mt-5">
                  <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 bg-brand-blue text-white hover:bg-brand-blue/90 h-11 px-5 py-2 w-full">
                    {"Bayar Sekarang"}
                    <Ikon nama="arrow-right" className="size-4" />
                  </button>
                </div>
              </div>
              <div role="button" tabIndex="0" aria-pressed="false" className="flex cursor-pointer flex-col rounded-card bg-card p-6 shadow-soft transition-all ring-1 ring-line hover:ring-brand-blue/40">
                <div className="mb-2 flex h-6 items-center">
                </div>
                <div className="text-xs font-semibold uppercase tracking-wide text-muted-fg">
                  {"Semester (6 bln)"}
                </div>
                <div className="mt-2 flex flex-wrap items-end gap-x-1.5">
                  <span className="font-heading text-3xl text-brand-dark">
                    {"Rp 599.000"}
                  </span>
                  <span className="mb-1 text-xs text-muted-fg">
                    {"/ "}
                    {"6 bulan"}
                  </span>
                </div>
                <div className="mt-4 rounded-xl border border-brand-blue/15 bg-brand-blue/5 p-4">
                  <div className="whitespace-nowrap font-heading text-xl text-brand-dark">
                    {"600"}
                    {" + "}
                    {"150"}
                    {" bonus "}
                    <span className="text-sm font-normal text-muted-fg">
                      {"kredit"}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                    <Ikon nama="file-text" className="size-4 shrink-0" />
                    {" ≈ "}
                    {"27"}
                    {" skripsi lengkap (Bab 1–5)"}
                  </div>
                  <div className="mt-1 text-xs text-muted-fg">
                    {"bila kreditnya hanya dipakai menulis bab — parafrase, cek plagiasi, PPT & simulasi sidang memakai kredit yang sama"}
                  </div>
                </div>
                <ul className="mt-4 flex-1 space-y-2">
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Skripsi lengkap Bab 1–5"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Unduh Word & Generate PPT"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Parafrase Bab 1–5"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Sitasi otomatis"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Lab Revisi"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Generate pertanyaan sidang"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Simulasi Sidang dengan AI"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Cek Turnitin (plagiarisme)"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Grup WA konsultasi selamanya"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Mantra Word + jatah AI harian"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2 mt-3 border-t border-line pt-3">
                    <Ikon nama="lock" className="mt-0.5 size-4 shrink-0 text-muted" />
                    <span className="text-xs leading-tight text-muted-fg">
                      {"Tesis, Disertasi & Artikel Jurnal"}
                    </span>
                  </li>
                </ul>
                <div className="mt-5">
                  <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 border border-line-kuat bg-card text-brand-dark hover:bg-secondary h-11 px-5 py-2 w-full">
                    {"Bayar Sekarang"}
                    <Ikon nama="arrow-right" className="size-4" />
                  </button>
                </div>
              </div>
              <div role="button" tabIndex="0" aria-pressed="false" className="flex cursor-pointer flex-col rounded-card bg-card p-6 shadow-soft transition-all ring-1 ring-line hover:ring-brand-blue/40">
                <div className="mb-2 flex h-6 items-center">
                </div>
                <div className="text-xs font-semibold uppercase tracking-wide text-muted-fg">
                  {"Tahunan"}
                </div>
                <div className="mt-2 flex flex-wrap items-end gap-x-1.5">
                  <span className="font-heading text-3xl text-brand-dark">
                    {"Rp 999.000"}
                  </span>
                  <span className="mb-1 text-xs text-muted-fg">
                    {"/ "}
                    {"tahun"}
                  </span>
                </div>
                <div className="mt-4 rounded-xl border border-brand-blue/15 bg-brand-blue/5 p-4">
                  <div className="whitespace-nowrap font-heading text-xl text-brand-dark">
                    {"1200"}
                    {" + "}
                    {"300"}
                    {" bonus "}
                    <span className="text-sm font-normal text-muted-fg">
                      {"kredit"}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                    <Ikon nama="file-text" className="size-4 shrink-0" />
                    {" ≈ "}
                    {"55"}
                    {" skripsi lengkap (Bab 1–5)"}
                  </div>
                  <div className="mt-1 text-xs text-muted-fg">
                    {"bila kreditnya hanya dipakai menulis bab — parafrase, cek plagiasi, PPT & simulasi sidang memakai kredit yang sama"}
                  </div>
                </div>
                <ul className="mt-4 flex-1 space-y-2">
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Skripsi lengkap Bab 1–5"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Unduh Word & Generate PPT"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Parafrase Bab 1–5"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Sitasi otomatis"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Lab Revisi"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Generate pertanyaan sidang"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Simulasi Sidang dengan AI"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Cek Turnitin (plagiarisme)"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Grup WA konsultasi selamanya"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Mantra Word + jatah AI harian"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2 mt-3 border-t border-line pt-3">
                    <Ikon nama="lock" className="mt-0.5 size-4 shrink-0 text-muted" />
                    <span className="text-xs leading-tight text-muted-fg">
                      {"Tesis, Disertasi & Artikel Jurnal"}
                    </span>
                  </li>
                </ul>
                <div className="mt-5">
                  <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 border border-line-kuat bg-card text-brand-dark hover:bg-secondary h-11 px-5 py-2 w-full">
                    {"Bayar Sekarang"}
                    <Ikon nama="arrow-right" className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>
          <section>
            <div className="mb-5 flex items-center justify-center gap-2">
              <Ikon nama="sparkles" className="size-5 text-brand-blue" />
              <h3 className="font-heading text-xl text-brand-dark">
                {"Paket Profesor"}
              </h3>
              <span className="text-sm text-muted-fg">
                {"— semua fitur + Artikel Sinta/Scopus"}
              </span>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              <div role="button" tabIndex="0" aria-pressed="false" className="flex cursor-pointer flex-col rounded-card bg-card p-6 shadow-soft transition-all ring-1 ring-line hover:ring-brand-blue/40">
                <div className="mb-2 flex h-6 items-center">
                </div>
                <div className="text-xs font-semibold uppercase tracking-wide text-muted-fg">
                  {"Bulanan"}
                </div>
                <div className="mt-2 flex flex-wrap items-end gap-x-1.5">
                  <span className="font-heading text-3xl text-brand-dark">
                    {"Rp 159.000"}
                  </span>
                  <span className="mb-1 text-xs text-muted-fg">
                    {"/ "}
                    {"bulan"}
                  </span>
                </div>
                <div className="mt-4 rounded-xl border border-brand-blue/15 bg-brand-blue/5 p-4">
                  <div className="whitespace-nowrap font-heading text-xl text-brand-dark">
                    {"150"}
                    {" + "}
                    {"10"}
                    {" bonus "}
                    <span className="text-sm font-normal text-muted-fg">
                      {"kredit"}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                    <Ikon nama="file-text" className="size-4 shrink-0" />
                    {" ≈ "}
                    {"5"}
                    {" skripsi lengkap (Bab 1–5)"}
                  </div>
                  <div className="mt-1 text-xs text-muted-fg">
                    {"bila kreditnya hanya dipakai menulis bab — parafrase, cek plagiasi, PPT & simulasi sidang memakai kredit yang sama"}
                  </div>
                </div>
                <ul className="mt-4 flex-1 space-y-2">
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Skripsi (S1) + semua fitur Mahasiswa"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Tesis (S2) & Disertasi (S3)"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Cek kecocokan referensi"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Cari & ubah referensi otomatis"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Ubah skripsi → artikel"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Artikel Scopus"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Artikel SINTA"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Cek Turnitin (plagiarisme)"}
                    </span>
                  </li>
                </ul>
                <div className="mt-5">
                  <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 border border-line-kuat bg-card text-brand-dark hover:bg-secondary h-11 px-5 py-2 w-full">
                    {"Bayar Sekarang"}
                    <Ikon nama="arrow-right" className="size-4" />
                  </button>
                </div>
              </div>
              <div role="button" tabIndex="0" aria-pressed="true" className="flex cursor-pointer flex-col rounded-card bg-card p-6 shadow-soft transition-all ring-2 ring-brand-blue">
                <div className="mb-2 flex h-6 items-center">
                  <span className="inline-flex items-center gap-1 rounded-chip bg-brand-blue/10 px-2.5 py-1 text-xs font-semibold text-brand-blue">
                    <Ikon nama="star" className="size-3.5 fill-brand-blue" />
                    {" Populer"}
                  </span>
                </div>
                <div className="text-xs font-semibold uppercase tracking-wide text-muted-fg">
                  {"3 Bulan"}
                </div>
                <div className="mt-2 flex flex-wrap items-end gap-x-1.5">
                  <span className="font-heading text-3xl text-brand-dark">
                    {"Rp 450.000"}
                  </span>
                  <span className="mb-1 text-xs text-muted-fg">
                    {"/ "}
                    {"3 bulan"}
                  </span>
                </div>
                <div className="mt-4 rounded-xl border border-brand-blue/15 bg-brand-blue/5 p-4">
                  <div className="whitespace-nowrap font-heading text-xl text-brand-dark">
                    {"450"}
                    {" + "}
                    {"75"}
                    {" bonus "}
                    <span className="text-sm font-normal text-muted-fg">
                      {"kredit"}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                    <Ikon nama="file-text" className="size-4 shrink-0" />
                    {" ≈ "}
                    {"19"}
                    {" skripsi lengkap (Bab 1–5)"}
                  </div>
                  <div className="mt-1 text-xs text-muted-fg">
                    {"bila kreditnya hanya dipakai menulis bab — parafrase, cek plagiasi, PPT & simulasi sidang memakai kredit yang sama"}
                  </div>
                </div>
                <ul className="mt-4 flex-1 space-y-2">
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Skripsi (S1) + semua fitur Mahasiswa"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Tesis (S2) & Disertasi (S3)"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Cek kecocokan referensi"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Cari & ubah referensi otomatis"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Ubah skripsi → artikel"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Artikel Scopus"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Artikel SINTA"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Cek Turnitin (plagiarisme)"}
                    </span>
                  </li>
                </ul>
                <div className="mt-5">
                  <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 bg-brand-blue text-white hover:bg-brand-blue/90 h-11 px-5 py-2 w-full">
                    {"Bayar Sekarang"}
                    <Ikon nama="arrow-right" className="size-4" />
                  </button>
                </div>
              </div>
              <div role="button" tabIndex="0" aria-pressed="false" className="flex cursor-pointer flex-col rounded-card bg-card p-6 shadow-soft transition-all ring-1 ring-line hover:ring-brand-blue/40">
                <div className="mb-2 flex h-6 items-center">
                </div>
                <div className="text-xs font-semibold uppercase tracking-wide text-muted-fg">
                  {"Semester (6 bln)"}
                </div>
                <div className="mt-2 flex flex-wrap items-end gap-x-1.5">
                  <span className="font-heading text-3xl text-brand-dark">
                    {"Rp 900.000"}
                  </span>
                  <span className="mb-1 text-xs text-muted-fg">
                    {"/ "}
                    {"6 bulan"}
                  </span>
                </div>
                <div className="mt-4 rounded-xl border border-brand-blue/15 bg-brand-blue/5 p-4">
                  <div className="whitespace-nowrap font-heading text-xl text-brand-dark">
                    {"900"}
                    {" + "}
                    {"200"}
                    {" bonus "}
                    <span className="text-sm font-normal text-muted-fg">
                      {"kredit"}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                    <Ikon nama="file-text" className="size-4 shrink-0" />
                    {" ≈ "}
                    {"40"}
                    {" skripsi lengkap (Bab 1–5)"}
                  </div>
                  <div className="mt-1 text-xs text-muted-fg">
                    {"bila kreditnya hanya dipakai menulis bab — parafrase, cek plagiasi, PPT & simulasi sidang memakai kredit yang sama"}
                  </div>
                </div>
                <ul className="mt-4 flex-1 space-y-2">
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Skripsi (S1) + semua fitur Mahasiswa"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Tesis (S2) & Disertasi (S3)"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Cek kecocokan referensi"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Cari & ubah referensi otomatis"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Ubah skripsi → artikel"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Artikel Scopus"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Artikel SINTA"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Cek Turnitin (plagiarisme)"}
                    </span>
                  </li>
                </ul>
                <div className="mt-5">
                  <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 border border-line-kuat bg-card text-brand-dark hover:bg-secondary h-11 px-5 py-2 w-full">
                    {"Bayar Sekarang"}
                    <Ikon nama="arrow-right" className="size-4" />
                  </button>
                </div>
              </div>
              <div role="button" tabIndex="0" aria-pressed="false" className="flex cursor-pointer flex-col rounded-card bg-card p-6 shadow-soft transition-all ring-1 ring-line hover:ring-brand-blue/40">
                <div className="mb-2 flex h-6 items-center">
                </div>
                <div className="text-xs font-semibold uppercase tracking-wide text-muted-fg">
                  {"Tahunan"}
                </div>
                <div className="mt-2 flex flex-wrap items-end gap-x-1.5">
                  <span className="font-heading text-3xl text-brand-dark">
                    {"Rp 1.800.000"}
                  </span>
                  <span className="mb-1 text-xs text-muted-fg">
                    {"/ "}
                    {"tahun"}
                  </span>
                </div>
                <div className="mt-4 rounded-xl border border-brand-blue/15 bg-brand-blue/5 p-4">
                  <div className="whitespace-nowrap font-heading text-xl text-brand-dark">
                    {"3000"}
                    {" + "}
                    {"500"}
                    {" bonus "}
                    <span className="text-sm font-normal text-muted-fg">
                      {"kredit"}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                    <Ikon nama="file-text" className="size-4 shrink-0" />
                    {" ≈ "}
                    {"129"}
                    {" skripsi lengkap (Bab 1–5)"}
                  </div>
                  <div className="mt-1 text-xs text-muted-fg">
                    {"bila kreditnya hanya dipakai menulis bab — parafrase, cek plagiasi, PPT & simulasi sidang memakai kredit yang sama"}
                  </div>
                </div>
                <ul className="mt-4 flex-1 space-y-2">
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Skripsi (S1) + semua fitur Mahasiswa"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Tesis (S2) & Disertasi (S3)"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Cek kecocokan referensi"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Cari & ubah referensi otomatis"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Ubah skripsi → artikel"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Artikel Scopus"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Artikel SINTA"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
                    <span className="text-xs leading-tight text-brand-dark">
                      {"Cek Turnitin (plagiarisme)"}
                    </span>
                  </li>
                </ul>
                <div className="mt-5">
                  <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 border border-line-kuat bg-card text-brand-dark hover:bg-secondary h-11 px-5 py-2 w-full">
                    {"Bayar Sekarang"}
                    <Ikon nama="arrow-right" className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>
          <div className="rounded-card border border-brand-blue/50 bg-brand-blue/5 p-7 ring-1 ring-brand-blue/20">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-heading text-lg text-brand-dark">
                  {"University"}
                </h3>
                <p className="text-sm text-muted-fg">
                  {"Untuk kampus/fakultas — banyak akun, tahunan, semua fitur."}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-accent/10 text-accent">
                {"Institusi"}
              </span>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-line-kuat bg-card p-5 text-center">
                <p className="font-heading text-xl text-brand-dark">
                  {"20"}
                  {" akun"}
                </p>
                <p className="mt-1 text-sm font-semibold text-brand-blue">
                  {"Hubungi kami"}
                </p>
                <p className="text-xs text-muted-fg">
                  {"harga khusus institusi"}
                </p>
              </div>
              <div className="rounded-lg border border-line-kuat bg-card p-5 text-center">
                <p className="font-heading text-xl text-brand-dark">
                  {"50"}
                  {" akun"}
                </p>
                <p className="mt-1 text-sm font-semibold text-brand-blue">
                  {"Hubungi kami"}
                </p>
                <p className="text-xs text-muted-fg">
                  {"harga khusus institusi"}
                </p>
              </div>
              <div className="rounded-lg border border-line-kuat bg-card p-5 text-center">
                <p className="font-heading text-xl text-brand-dark">
                  {"100"}
                  {" akun"}
                </p>
                <p className="mt-1 text-sm font-semibold text-brand-blue">
                  {"Hubungi kami"}
                </p>
                <p className="text-xs text-muted-fg">
                  {"harga khusus institusi"}
                </p>
              </div>
            </div>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              <li className="flex items-start gap-2 text-sm text-muted-fg">
                <Ikon nama="check" className="mt-0.5 size-4 shrink-0 text-success" />
                {"Semua fitur Profesor"}
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-fg">
                <Ikon nama="check" className="mt-0.5 size-4 shrink-0 text-success" />
                {"Kelola banyak akun mahasiswa/dosen"}
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-fg">
                <Ikon nama="check" className="mt-0.5 size-4 shrink-0 text-success" />
                {"Dashboard admin institusi"}
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-fg">
                <Ikon nama="check" className="mt-0.5 size-4 shrink-0 text-success" />
                {"Prioritas dukungan & pendampingan"}
              </li>
            </ul>
            <Link className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 border border-line-kuat bg-card text-brand-dark hover:bg-secondary h-11 px-5 py-2 mt-6 w-fit" href="/kontak">
              {"Hubungi Tim Kami"}
            </Link>
          </div>
        </div>
      </section>
      <section className="pb-24">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-3xl">
          <h2 className="text-center text-2xl font-heading text-brand-dark">
            {"Pertanyaan seputar harga"}
          </h2>
          <AkordeonRiset className="mt-8" items={FAQ_A} />
        </div>
      </section>
    </>
  );
}
