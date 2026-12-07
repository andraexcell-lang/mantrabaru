import Link from 'next/link';
import { Suspense } from 'react';
import Ikon from '@/components/Ikon';
import BelajarAksi from '@/components/BelajarAksi';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Pembelajaran' };

const JALUR = [
  { badge: 'S1', judul: 'Skripsi', ikon: 'graduation-cap', desc: 'Dari cari masalah sampai sidang, dibahas step by step.', bagian: 11, materi: 79, delay: '0ms' },
  { badge: 'S2', judul: 'Tesis', ikon: 'book-open', desc: 'Materi tesis S2: cari gap dan novelty, susun teori dan metode, publikasi, sampai ujian.', bagian: 7, materi: 32, delay: '50ms' },
  { badge: 'S3', judul: 'Disertasi', ikon: 'landmark', desc: 'Panduan ringkas menyusun disertasi S3, dari mencari novelty sampai ujian terbuka.', bagian: 7, materi: 34, delay: '100ms' },
  { badge: 'Jurnal', judul: 'Artikel Jurnal', ikon: 'newspaper', desc: 'Cara menulis artikel jurnal dan mengubah skripsi jadi artikel, dijelaskan step by step.', bagian: 7, materi: 29, delay: '150ms' },
  { badge: 'Semua', judul: 'Ragam Metode', ikon: 'flask-conical', desc: 'Pahami dulu delapan metode penelitian yang paling sering dipakai, baru pilih yang sesuai dengan masalahmu.', bagian: 8, materi: 37, delay: '200ms' },
  { badge: 'D3–S1', judul: 'Karya Ilmiah Lain', ikon: 'layers', desc: 'Makalah, proposal, laporan PKL, Karil UT, esai, sampai presentasi dibahas di sini.', bagian: 8, materi: 32, delay: '250ms' },
];

const EBOOK = [
  { judul: 'Skripsi', materi: 79, ikon: 'graduation-cap' },
  { judul: 'Tesis', materi: 32, ikon: 'book-open' },
  { judul: 'Disertasi', materi: 34, ikon: 'landmark' },
  { judul: 'Artikel Jurnal', materi: 29, ikon: 'newspaper' },
  { judul: 'Ragam Metode', materi: 37, ikon: 'flask-conical' },
  { judul: 'Karya Ilmiah Lain', materi: 32, ikon: 'layers' },
];

// Konten ditunda dalam Suspense agar live-streaming-nya PERSIS seperti live
// (raw HTML live hanya memuat <nav> di dalam <main>; isi halaman di-stream).
async function Tunda({ children }) {
  await new Promise((r) => setTimeout(r, 0));
  return children;
}

export default function PembelajaranPage() {
  return (
    <div className="space-y-4">
      <BelajarAksi />
      <nav aria-label="Tutorial" className="inline-flex max-w-full rounded-lg border border-line-kuat bg-card p-1 text-sm">
        <Link className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 font-semibold text-muted-fg hover:text-brand-dark" href="/dashboard/member/tutorial"><Ikon nama="circle-play" className="size-4" /> Video Tutorial</Link>
        <Link aria-current="page" className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 font-semibold bg-brand-blue text-white" href="/dashboard/member/pembelajaran"><Ikon nama="book-open" className="size-4" /> Pembelajaran &amp; Ebook</Link>
      </nav>
      <Suspense fallback={null}>
        <Tunda>
      <div className="mx-auto max-w-6xl space-y-6 pb-16">
        <section className="pembelajaran_latarGelap__Bmkzr relative overflow-hidden rounded-3xl border border-white/5 px-6 py-8 text-white sm:px-10 sm:py-12">
          <div className="pembelajaran_kilau__dOy_w pointer-events-none absolute inset-0" aria-hidden="true"></div>
          <div className="relative grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300"><Ikon nama="graduation-cap" className="size-3.5" /> Pembelajaran · Gratis</span>
              <h1 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-[42px]">Belajar Nyusun Skripsi, Tesis, dan Artikel <span className="text-[#fde7cc]">Step by Step</span></h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">Materi dari mimin Mantra, diurutkan sesuai urutan nulis: cari masalah, bikin judul, Bab 1 sampai Bab 5, sampai sidang. Pilih jalurnya, klik materinya, baca penjelasannya.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button type="button" className="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-900/40 transition hover:bg-blue-500">Mulai dari Skripsi <Ikon nama="arrow-right" className="size-4" /></button>
                <button type="button" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"><Ikon nama="download" className="size-4" /> Unduh Ebook Gratis</button>
              </div>
            </div>
            <dl className="grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04] py-4 text-center">
              <div className="px-2"><dt className="sr-only">Jalur belajar</dt><dd className="text-2xl font-extrabold text-white sm:text-3xl">6</dd><dd className="mt-0.5 text-[11px] font-medium text-slate-400 sm:text-xs">Jalur belajar</dd></div>
              <div className="px-2"><dt className="sr-only">Materi</dt><dd className="text-2xl font-extrabold text-white sm:text-3xl">243</dd><dd className="mt-0.5 text-[11px] font-medium text-slate-400 sm:text-xs">Materi</dd></div>
              <div className="px-2"><dt className="sr-only">Ebook gratis</dt><dd className="text-2xl font-extrabold text-white sm:text-3xl">PDF</dd><dd className="mt-0.5 text-[11px] font-medium text-slate-400 sm:text-xs">Ebook gratis</dd></div>
            </dl>
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-end justify-between gap-3">
            <h2 className="text-lg font-extrabold text-brand-dark">Pilih jalur belajar</h2>
            <p className="hidden text-xs text-muted-fg sm:block">Progres baca tersimpan di perangkat ini</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {JALUR.map((j) => (
              <button key={j.judul} type="button" className="pembelajaran_muncul__XLEHc group relative flex min-h-[176px] flex-col overflow-hidden rounded-2xl border bg-card p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md border-line hover:border-brand-blue/50" style={{ animationDelay: j.delay }}>
                <span className="absolute inset-x-0 top-0 h-1 bg-brand-blue transition-opacity opacity-0 group-hover:opacity-100" aria-hidden="true"></span>
                <span className="flex items-start justify-between gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl transition bg-brand-blue/10 text-brand-blue group-hover:bg-brand-blue group-hover:text-white"><Ikon nama={j.ikon} className="size-5" /></span>
                  <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] font-bold text-muted-fg">{j.badge}</span>
                </span>
                <span className="mt-4 text-lg font-extrabold leading-tight text-brand-dark">{j.judul}</span>
                <span className="mt-1 text-sm leading-snug text-muted-fg">{j.desc}</span>
                <span className="mt-auto flex items-center justify-between gap-2 pt-4 text-xs font-semibold text-muted-fg">
                  <span>{j.bagian} bagian · {j.materi} materi</span>
                  <span className="inline-flex items-center gap-1 text-brand-blue">Buka <Ikon nama="arrow-right" className="size-3.5 transition group-hover:translate-x-0.5" /></span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <div className="scroll-mt-20">
          <div className="rounded-2xl border border-dashed border-line-kuat p-8 text-center text-sm text-muted-fg">Pilih salah satu jalur di atas, nanti daftar materinya muncul di sini.</div>
        </div>

        <section id="ebook-gratis" className="scroll-mt-20 rounded-2xl border border-line bg-card">
          <div className="flex flex-wrap items-start gap-4 border-b border-line p-5 sm:p-6">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue"><Ikon nama="file-text" className="size-5" /></span>
            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-extrabold text-brand-dark">Ebook Gratis</h2>
              <p className="mt-1 text-sm text-muted-fg">PDF berisi semua materi tiap jalur, lengkap dengan diagram dan kunci kuis. Bisa disimpan atau dicetak.</p>
            </div>
          </div>
          <div className="grid gap-3 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
            <a href="/api/pembelajaran/ebook-asli" className="group flex items-center gap-3 rounded-xl border border-brand-blue/40 bg-brand-blue/5 p-4 transition hover:border-brand-blue hover:shadow-sm">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-blue text-white"><Ikon nama="book-open" className="size-5" /></span>
              <span className="min-w-0 flex-1"><span className="block text-sm font-bold text-brand-dark">Ebook Panduan Skripsi Bab 1–3 (versi asli mimin)</span><span className="block text-xs text-muted-fg">1,2 MB · 31 halaman</span></span>
              <Ikon nama="download" className="size-5 shrink-0 text-brand-blue transition group-hover:translate-y-0.5" />
            </a>
            {EBOOK.map((e) => (
              <button key={e.judul} type="button" className="group flex items-center gap-3 rounded-xl border border-line p-4 text-left transition hover:border-brand-blue/50 hover:shadow-sm disabled:opacity-70">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue"><Ikon nama={e.ikon} className="size-5" /></span>
                <span className="min-w-0 flex-1"><span className="block text-sm font-bold text-brand-dark">Ebook Panduan {e.judul}</span><span className="block text-xs text-muted-fg">{e.materi} materi · PDF</span></span>
                <Ikon nama="download" className="size-5 shrink-0 text-brand-blue transition group-hover:translate-y-0.5" />
              </button>
            ))}
          </div>
        </section>
      </div>
        </Tunda>
      </Suspense>
    </div>
  );
}