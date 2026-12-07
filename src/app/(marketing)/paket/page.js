import Link from 'next/link';
import Ikon from '@/components/Ikon';
import InteraksiPublik from '@/components/InteraksiPublik';
import PaketAksi from '@/components/PaketAksi';

export const metadata = { title: "Pilih Paket — Mantra Riset" };

export default function Page() {
  return (
    <>
      <InteraksiPublik />
      <PaketAksi />
      <div className="py-12 sm:py-16">
        <div className="mx-auto w-full max-w-3xl px-4">
          <div className="flex flex-col items-center text-center">
            <img src="/logo-mantra.svg" alt="Mantra Riset" className="h-16 w-auto" />
            <h1 className="mt-3 font-heading text-2xl font-bold tracking-tight text-brand-dark">
              {"Mantra Riset"}
            </h1>
            <p className="mt-1 text-sm text-muted-fg">
              {"Pilih paket yang sesuai penelitianmu"}
            </p>
            <Link className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 bg-ai text-white hover:bg-ai/90 h-12 px-7 text-base mt-5 w-full max-w-xs" href="/dashboard/member">
              <Ikon nama="sparkles" className="size-4" />
              {" Mulai Gratis"}
            </Link>
          </div>
          <div id="pilih-paket" className="mt-8 grid scroll-mt-24 grid-cols-1 gap-4 sm:grid-cols-2">
            <Link className="group flex flex-col overflow-hidden rounded-card border border-black bg-card shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-md" href="/paket/mahasiswa">
              <div className="flex items-center gap-3 bg-gradient-to-br from-brand-blue/15 to-brand-blue/5 px-5 py-4">
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-blue/15 text-brand-blue">
                  <Ikon nama="graduation-cap" className="size-6" />
                </span>
                <div className="min-w-0">
                  <img src="/logo-mantra.svg" alt="" className="mb-0.5 h-4 w-auto opacity-80" />
                  <p className="text-xs font-bold uppercase tracking-widest bg-brand-blue/10 text-brand-blue inline-block rounded px-1.5 py-0.5">
                    {"MAHASISWA"}
                  </p>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-heading text-lg font-bold text-brand-dark">
                  {"Paket Mahasiswa"}
                </h2>
                <p className="mt-0.5 text-sm text-muted-fg">
                  {"Skripsi"}
                </p>
                <div className="mt-4 flex flex-wrap items-baseline gap-x-2">
                  <span className="font-heading text-2xl font-bold text-brand-dark">
                    {"Rp 109.000"}
                  </span>
                  <span className="text-sm text-muted-fg">
                    {"/bulan"}
                  </span>
                </div>
                <span className="mt-1.5 inline-flex w-fit items-center gap-1 text-[11px] font-semibold text-muted-fg">
                  <Ikon nama="shopping-bag" className="size-3.5" />
                  {" 10.000+ terjual"}
                </span>
                <span className="mt-1.5 inline-block w-fit rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-bold text-success">
                  {"🎁 +"}
                  {"15"}
                  {" hari bonus"}
                </span>
                <p className="mt-2 text-xs text-muted-fg">
                  <b className="text-brand-dark">
                    {"110"}
                    {" kredit"}
                  </b>
                  {" ≈ "}
                  {"4"}
                  {" skripsi lengkap Bab 1–5"}
                  <span className="mt-0.5 block text-[11px] leading-snug">
                    {"bila kreditnya hanya dipakai menulis bab — parafrase, cek plagiasi, PPT & simulasi sidang memakai kredit yang sama"}
                  </span>
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue transition-transform group-hover:gap-1.5">
                  {"Lihat & pilih "}
                  <Ikon nama="arrow-right" className="size-4" />
                </span>
              </div>
            </Link>
            <Link className="group flex flex-col overflow-hidden rounded-card border border-black bg-card shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-md" href="/paket/profesor">
              <div className="flex items-center gap-3 bg-gradient-to-br from-ai/15 to-ai/5 px-5 py-4">
                <span className="flex size-11 items-center justify-center rounded-xl bg-ai/15 text-ai">
                  <Ikon nama="crown" className="size-6" />
                </span>
                <div className="min-w-0">
                  <img src="/logo-mantra.svg" alt="" className="mb-0.5 h-4 w-auto opacity-80" />
                  <p className="text-xs font-bold uppercase tracking-widest bg-ai/10 text-ai inline-block rounded px-1.5 py-0.5">
                    {"PROFESOR"}
                  </p>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-heading text-lg font-bold text-brand-dark">
                  {"Paket Profesor"}
                </h2>
                <p className="mt-0.5 text-sm text-muted-fg">
                  {"Skripsi · Tesis · Disertasi · Artikel"}
                </p>
                <div className="mt-4 flex flex-wrap items-baseline gap-x-2">
                  <span className="font-heading text-2xl font-bold text-brand-dark">
                    {"Rp 159.000"}
                  </span>
                  <span className="text-sm text-muted-fg">
                    {"/bulan"}
                  </span>
                </div>
                <span className="mt-1.5 inline-flex w-fit items-center gap-1 text-[11px] font-semibold text-muted-fg">
                  <Ikon nama="shopping-bag" className="size-3.5" />
                  {" 4.800+ terjual"}
                </span>
                <span className="mt-1.5 inline-block w-fit rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-bold text-success">
                  {"🎁 +"}
                  {"15"}
                  {" hari bonus"}
                </span>
                <p className="mt-2 text-xs text-muted-fg">
                  <b className="text-brand-dark">
                    {"160"}
                    {" kredit"}
                  </b>
                  {" ≈ "}
                  {"5"}
                  {" skripsi lengkap Bab 1–5"}
                  <span className="mt-0.5 block text-[11px] leading-snug">
                    {"bila kreditnya hanya dipakai menulis bab — parafrase, cek plagiasi, PPT & simulasi sidang memakai kredit yang sama"}
                  </span>
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue transition-transform group-hover:gap-1.5">
                  {"Lihat & pilih "}
                  <Ikon nama="arrow-right" className="size-4" />
                </span>
              </div>
            </Link>
          </div>
          <div className="mt-4 flex flex-col overflow-hidden rounded-card border border-black bg-card shadow-soft">
            <div className="flex items-center gap-3 bg-gradient-to-br from-success/15 to-success/5 px-5 py-4">
              <span className="flex size-11 items-center justify-center rounded-xl bg-success/15 text-success">
                <Ikon nama="file-text" className="size-6" />
              </span>
              <div className="min-w-0">
                <img src="/logo-mantra.svg" alt="" className="mb-0.5 h-4 w-auto opacity-80" />
                <p className="inline-block rounded bg-success/10 px-1.5 py-0.5 text-xs font-bold uppercase tracking-widest text-success">
                  {"TEMPLATE"}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:gap-6">
              <div className="min-w-0 flex-1">
                <h2 className="font-heading text-lg font-bold text-brand-dark">
                  {"Template Skripsi"}
                </h2>
                <p className="mt-0.5 text-sm text-muted-fg">
                  {"File Word (.docx) siap pakai"}
                </p>
                <p className="mt-4 font-heading text-2xl font-bold text-brand-dark">
                  {"Rp 0"}
                </p>
                <ul className="mt-2 space-y-1">
                  <li className="flex items-start gap-1.5 text-xs text-muted-fg">
                    <Ikon nama="check" className="mt-0.5 size-3.5 shrink-0 text-success" />
                    {"Pintasan keyboard untuk judul bab, sub bab, dan sub-sub bab"}
                  </li>
                  <li className="flex items-start gap-1.5 text-xs text-muted-fg">
                    <Ikon nama="check" className="mt-0.5 size-3.5 shrink-0 text-success" />
                    {"Nomor halaman otomatis: romawi di halaman awal, angka di isi"}
                  </li>
                  <li className="flex items-start gap-1.5 text-xs text-muted-fg">
                    <Ikon nama="check" className="mt-0.5 size-3.5 shrink-0 text-success" />
                    {"Daftar isi, daftar tabel, dan daftar gambar terisi otomatis"}
                  </li>
                </ul>
              </div>
              <div className="sm:w-52 sm:shrink-0">
                <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 bg-brand-blue text-white hover:bg-brand-blue/90 h-11 px-5 py-2 w-full">
                  {"Checkout · Rp 0"}
                  <Ikon nama="arrow-right" className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <section className="py-14 md:py-20" aria-labelledby="testimoni-judul">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-xs font-semibold text-muted-fg">
                  <Ikon nama="message-circle" className="size-3.5" />
                  {" Testimoni asli pengguna"}
                </span>
                <h2 id="testimoni-judul" className="mt-3 font-heading text-2xl leading-tight text-brand-dark md:text-4xl">
                  {"Apa kata mereka"}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-fg md:text-base">
                  {"Tangkapan layar asli dari grup pengguna Mantra Riset — dikirim sendiri oleh penggunanya, apa adanya."}
                </p>
              </div>
              <div className="hidden shrink-0 items-center gap-2 md:flex">
                <button type="button" aria-label="Testimoni sebelumnya" className="flex size-10 items-center justify-center rounded-full border border-line bg-card text-muted-fg transition-colors hover:border-line-kuat hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai">
                  <Ikon nama="chevron-left" className="size-5" />
                </button>
                <button type="button" aria-label="Testimoni berikutnya" className="flex size-10 items-center justify-center rounded-full border border-line bg-card text-muted-fg transition-colors hover:border-line-kuat hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai">
                  <Ikon nama="chevron-right" className="size-5" />
                </button>
              </div>
            </div>
            <div aria-roledescription="carousel">
              <div className="-my-4 flex gap-5 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory scroll-px-4 max-md:-mx-4 max-md:px-4 sm:max-md:-mx-6 sm:max-md:scroll-px-6 sm:max-md:px-6 md:-mx-3 md:overflow-hidden md:px-3" style={{ "--geser": "calc(-0 * (100% + 1.25rem))" }}>
                <article aria-roledescription="slide" aria-label="1 dari 11: Setia" className="flex w-[80%] shrink-0 snap-start flex-col rounded-2xl border border-blue-100/70 bg-card p-3 text-brand-dark sm:w-[46%] shadow-[0_6px_22px_-10px_rgba(96,165,250,0.35)] dark:border-line dark:shadow-[0_6px_22px_-10px_rgba(96,165,250,0.18)] md:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_2.5rem)/3)] md:[transform:translateX(var(--geser))] md:transition-transform md:duration-500 md:ease-out motion-reduce:transition-none">
                  <button type="button" aria-label="Perbesar tangkapan layar testimoni Setia" className="group relative block h-[340px] w-full overflow-hidden rounded-xl bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai md:h-[380px]">
                    <img src="/testimoni/setia-sempro-sukses.webp" alt="Tangkapan layar pesan grup: foto seusai seminar proposal sambil memegang map merah bersama dua dosen yang wajahnya disamarkan, disertai pesan bahwa sempronya sukses dengan hasil maksimal dan ucapan terima kasih kepada Mantra Riset serta admin yang cepat merespons." width="720" height="1075" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-3 pb-3 pt-14 text-xs font-semibold text-white">
                      <Ikon nama="maximize2" className="size-3.5" />
                      {" Ketuk untuk baca utuh"}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col px-2 pb-1.5 pt-4">
                    <p className="font-heading text-base leading-snug md:text-[17px]">
                      {"Seminar proposal sukses, hasil maksimal"}
                    </p>
                    <div className="mt-auto flex items-center gap-3 pt-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-sm font-bold text-brand-blue" aria-hidden="true">
                        {"S"}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {"Setia"}
                        </p>
                        <p className="truncate text-xs text-muted-fg">
                          {"Grup pengguna Mantra Riset"}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
                <article aria-roledescription="slide" aria-label="2 dari 11: Edrd" className="flex w-[80%] shrink-0 snap-start flex-col rounded-2xl border border-blue-100/70 bg-card p-3 text-brand-dark sm:w-[46%] shadow-[0_6px_22px_-10px_rgba(96,165,250,0.35)] dark:border-line dark:shadow-[0_6px_22px_-10px_rgba(96,165,250,0.18)] md:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_2.5rem)/3)] md:[transform:translateX(var(--geser))] md:transition-transform md:duration-500 md:ease-out motion-reduce:transition-none">
                  <button type="button" aria-label="Perbesar tangkapan layar testimoni Edrd" className="group relative block h-[340px] w-full overflow-hidden rounded-xl bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai md:h-[380px]">
                    <img src="/testimoni/edrd-ijazah-turun.webp" alt="Tangkapan layar pesan grup: Edrd menulis skripsinya yang tiga tahun mandek akhirnya selesai, dan ijazahnya bisa turun setelah revisi diterima." width="720" height="1266" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-3 pb-3 pt-14 text-xs font-semibold text-white">
                      <Ikon nama="maximize2" className="size-3.5" />
                      {" Ketuk untuk baca utuh"}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col px-2 pb-1.5 pt-4">
                    <p className="font-heading text-base leading-snug md:text-[17px]">
                      {"Skripsi 3 tahun mandek akhirnya selesai"}
                    </p>
                    <div className="mt-auto flex items-center gap-3 pt-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-sm font-bold text-brand-blue" aria-hidden="true">
                        {"E"}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {"Edrd"}
                        </p>
                        <p className="truncate text-xs text-muted-fg">
                          {"Grup pengguna Mantra Riset"}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
                <article aria-roledescription="slide" aria-label="3 dari 11: Lolita" className="flex w-[80%] shrink-0 snap-start flex-col rounded-2xl border border-blue-100/70 bg-card p-3 text-brand-dark sm:w-[46%] shadow-[0_6px_22px_-10px_rgba(96,165,250,0.35)] dark:border-line dark:shadow-[0_6px_22px_-10px_rgba(96,165,250,0.18)] md:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_2.5rem)/3)] md:[transform:translateX(var(--geser))] md:transition-transform md:duration-500 md:ease-out motion-reduce:transition-none">
                  <button type="button" aria-label="Perbesar tangkapan layar testimoni Lolita" className="group relative block h-[340px] w-full overflow-hidden rounded-xl bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai md:h-[380px]">
                    <img src="/testimoni/lolita-lulus-mpd.webp" alt="Tangkapan layar pesan grup: foto wisuda dengan selempang M.Pd, disertai pesan bahwa ia sudah dinyatakan lulus dan berpesan AI hanya sebagai jembatan." width="720" height="1315" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-3 pb-3 pt-14 text-xs font-semibold text-white">
                      <Ikon nama="maximize2" className="size-3.5" />
                      {" Ketuk untuk baca utuh"}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col px-2 pb-1.5 pt-4">
                    <p className="font-heading text-base leading-snug md:text-[17px]">
                      {"Dinyatakan lulus — M.Pd"}
                    </p>
                    <div className="mt-auto flex items-center gap-3 pt-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-sm font-bold text-brand-blue" aria-hidden="true">
                        {"L"}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {"Lolita"}
                        </p>
                        <p className="truncate text-xs text-muted-fg">
                          {"Magister Pendidikan"}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
                <article aria-roledescription="slide" aria-label="4 dari 11: Arista" className="flex w-[80%] shrink-0 snap-start flex-col rounded-2xl border border-blue-100/70 bg-card p-3 text-brand-dark sm:w-[46%] shadow-[0_6px_22px_-10px_rgba(96,165,250,0.35)] dark:border-line dark:shadow-[0_6px_22px_-10px_rgba(96,165,250,0.18)] md:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_2.5rem)/3)] md:[transform:translateX(var(--geser))] md:transition-transform md:duration-500 md:ease-out motion-reduce:transition-none">
                  <button type="button" aria-label="Perbesar tangkapan layar testimoni Arista" className="group relative block h-[340px] w-full overflow-hidden rounded-xl bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai md:h-[380px]">
                    <img src="/testimoni/arista-sempro-acc.webp" alt="Tangkapan layar pesan grup: Arista mengabarkan seminar proposalnya di-ACC dan dipersilakan lanjut." width="720" height="1239" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-3 pb-3 pt-14 text-xs font-semibold text-white">
                      <Ikon nama="maximize2" className="size-3.5" />
                      {" Ketuk untuk baca utuh"}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col px-2 pb-1.5 pt-4">
                    <p className="font-heading text-base leading-snug md:text-[17px]">
                      {"Seminar proposal di-ACC"}
                    </p>
                    <div className="mt-auto flex items-center gap-3 pt-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-sm font-bold text-brand-blue" aria-hidden="true">
                        {"A"}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {"Arista"}
                        </p>
                        <p className="truncate text-xs text-muted-fg">
                          {"Grup pengguna Mantra Riset"}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
                <article aria-roledescription="slide" aria-label="5 dari 11: Nursalam" className="flex w-[80%] shrink-0 snap-start flex-col rounded-2xl border border-blue-100/70 bg-card p-3 text-brand-dark sm:w-[46%] shadow-[0_6px_22px_-10px_rgba(96,165,250,0.35)] dark:border-line dark:shadow-[0_6px_22px_-10px_rgba(96,165,250,0.18)] md:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_2.5rem)/3)] md:[transform:translateX(var(--geser))] md:transition-transform md:duration-500 md:ease-out motion-reduce:transition-none">
                  <button type="button" aria-label="Perbesar tangkapan layar testimoni Nursalam" className="group relative block h-[340px] w-full overflow-hidden rounded-xl bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai md:h-[380px]">
                    <img src="/testimoni/nursalam-sidang-hasil.webp" alt="Tangkapan layar pesan grup: foto meja sidang, disertai pesan bahwa ia sudah selesai sidang hasil dan berpamitan dari grup." width="720" height="1306" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-3 pb-3 pt-14 text-xs font-semibold text-white">
                      <Ikon nama="maximize2" className="size-3.5" />
                      {" Ketuk untuk baca utuh"}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col px-2 pb-1.5 pt-4">
                    <p className="font-heading text-base leading-snug md:text-[17px]">
                      {"Selesai sidang hasil"}
                    </p>
                    <div className="mt-auto flex items-center gap-3 pt-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-sm font-bold text-brand-blue" aria-hidden="true">
                        {"N"}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {"Nursalam"}
                        </p>
                        <p className="truncate text-xs text-muted-fg">
                          {"Ujian tesis, Pascasarjana"}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
                <article aria-roledescription="slide" aria-label="6 dari 11: Fikri" className="flex w-[80%] shrink-0 snap-start flex-col rounded-2xl border border-blue-100/70 bg-card p-3 text-brand-dark sm:w-[46%] shadow-[0_6px_22px_-10px_rgba(96,165,250,0.35)] dark:border-line dark:shadow-[0_6px_22px_-10px_rgba(96,165,250,0.18)] md:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_2.5rem)/3)] md:[transform:translateX(var(--geser))] md:transition-transform md:duration-500 md:ease-out motion-reduce:transition-none">
                  <button type="button" aria-label="Perbesar tangkapan layar testimoni Fikri" className="group relative block h-[340px] w-full overflow-hidden rounded-xl bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai md:h-[380px]">
                    <img src="/testimoni/fikri-lulus-sidang.webp" alt="Tangkapan layar pesan grup: foto seusai sidang skripsi di depan layar presentasi, disertai ucapan terima kasih." width="720" height="1262" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-3 pb-3 pt-14 text-xs font-semibold text-white">
                      <Ikon nama="maximize2" className="size-3.5" />
                      {" Ketuk untuk baca utuh"}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col px-2 pb-1.5 pt-4">
                    <p className="font-heading text-base leading-snug md:text-[17px]">
                      {"Lulus sidang skripsi"}
                    </p>
                    <div className="mt-auto flex items-center gap-3 pt-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-sm font-bold text-brand-blue" aria-hidden="true">
                        {"F"}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {"Fikri"}
                        </p>
                        <p className="truncate text-xs text-muted-fg">
                          {"Ilmu Keperawatan"}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
                <article aria-roledescription="slide" aria-label="7 dari 11: Anggota grup" className="flex w-[80%] shrink-0 snap-start flex-col rounded-2xl border border-blue-100/70 bg-card p-3 text-brand-dark sm:w-[46%] shadow-[0_6px_22px_-10px_rgba(96,165,250,0.35)] dark:border-line dark:shadow-[0_6px_22px_-10px_rgba(96,165,250,0.18)] md:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_2.5rem)/3)] md:[transform:translateX(var(--geser))] md:transition-transform md:duration-500 md:ease-out motion-reduce:transition-none">
                  <button type="button" aria-label="Perbesar tangkapan layar testimoni Anggota grup" className="group relative block h-[340px] w-full overflow-hidden rounded-xl bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai md:h-[380px]">
                    <img src="/testimoni/jurnal-tahap-copyediting.webp" alt="Tangkapan layar pesan grup: tangkapan dasbor OJS yang menunjukkan naskah sudah melewati review dan masuk tahap copyediting." width="720" height="1600" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-3 pb-3 pt-14 text-xs font-semibold text-white">
                      <Ikon nama="maximize2" className="size-3.5" />
                      {" Ketuk untuk baca utuh"}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col px-2 pb-1.5 pt-4">
                    <p className="font-heading text-base leading-snug md:text-[17px]">
                      {"Artikel jurnal sampai tahap copyediting"}
                    </p>
                    <div className="mt-auto flex items-center gap-3 pt-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-sm font-bold text-brand-blue" aria-hidden="true">
                        {"A"}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {"Anggota grup"}
                        </p>
                        <p className="truncate text-xs text-muted-fg">
                          {"Proses submit di OJS"}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
                <article aria-roledescription="slide" aria-label="8 dari 11: Monika" className="flex w-[80%] shrink-0 snap-start flex-col rounded-2xl border border-blue-100/70 bg-card p-3 text-brand-dark sm:w-[46%] shadow-[0_6px_22px_-10px_rgba(96,165,250,0.35)] dark:border-line dark:shadow-[0_6px_22px_-10px_rgba(96,165,250,0.18)] md:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_2.5rem)/3)] md:[transform:translateX(var(--geser))] md:transition-transform md:duration-500 md:ease-out motion-reduce:transition-none">
                  <button type="button" aria-label="Perbesar tangkapan layar testimoni Monika" className="group relative block h-[340px] w-full overflow-hidden rounded-xl bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai md:h-[380px]">
                    <img src="/testimoni/monika-selesai-sidang.webp" alt="Tangkapan layar pesan grup: Monika berpamitan dari grup karena sudah menyelesaikan sidang dan sebentar lagi wisuda, disertai ucapan terima kasih kepada Mantra Riset." width="589" height="1280" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-3 pb-3 pt-14 text-xs font-semibold text-white">
                      <Ikon nama="maximize2" className="size-3.5" />
                      {" Ketuk untuk baca utuh"}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col px-2 pb-1.5 pt-4">
                    <p className="font-heading text-base leading-snug md:text-[17px]">
                      {"Selesai sidang, tinggal menuju wisuda"}
                    </p>
                    <div className="mt-auto flex items-center gap-3 pt-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-sm font-bold text-brand-blue" aria-hidden="true">
                        {"M"}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {"Monika"}
                        </p>
                        <p className="truncate text-xs text-muted-fg">
                          {"Grup pengguna Mantra Riset"}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
                <article aria-roledescription="slide" aria-label="9 dari 11: Dewi" className="flex w-[80%] shrink-0 snap-start flex-col rounded-2xl border border-blue-100/70 bg-card p-3 text-brand-dark sm:w-[46%] shadow-[0_6px_22px_-10px_rgba(96,165,250,0.35)] dark:border-line dark:shadow-[0_6px_22px_-10px_rgba(96,165,250,0.18)] md:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_2.5rem)/3)] md:[transform:translateX(var(--geser))] md:transition-transform md:duration-500 md:ease-out motion-reduce:transition-none">
                  <button type="button" aria-label="Perbesar tangkapan layar testimoni Dewi" className="group relative block h-[340px] w-full overflow-hidden rounded-xl bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai md:h-[380px]">
                    <img src="/testimoni/dewi-turnitin-8-persen.webp" alt="Tangkapan layar pesan grup: laporan Turnitin dengan similarity index 8 persen — 6 persen sumber internet, 5 persen publikasi, 2 persen makalah mahasiswa — beserta daftar sumber kecocokannya yang semuanya di bawah 1 persen." width="720" height="1565" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-3 pb-3 pt-14 text-xs font-semibold text-white">
                      <Ikon nama="maximize2" className="size-3.5" />
                      {" Ketuk untuk baca utuh"}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col px-2 pb-1.5 pt-4">
                    <p className="font-heading text-base leading-snug md:text-[17px]">
                      {"Similarity Turnitin 8%"}
                    </p>
                    <div className="mt-auto flex items-center gap-3 pt-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-sm font-bold text-brand-blue" aria-hidden="true">
                        {"D"}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {"Dewi"}
                        </p>
                        <p className="truncate text-xs text-muted-fg">
                          {"Laporan Turnitin dibagikan di grup"}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
                <article aria-roledescription="slide" aria-label="10 dari 11: Anggota grup" className="flex w-[80%] shrink-0 snap-start flex-col rounded-2xl border border-blue-100/70 bg-card p-3 text-brand-dark sm:w-[46%] shadow-[0_6px_22px_-10px_rgba(96,165,250,0.35)] dark:border-line dark:shadow-[0_6px_22px_-10px_rgba(96,165,250,0.18)] md:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_2.5rem)/3)] md:[transform:translateX(var(--geser))] md:transition-transform md:duration-500 md:ease-out motion-reduce:transition-none">
                  <button type="button" aria-label="Perbesar tangkapan layar testimoni Anggota grup" className="group relative block h-[340px] w-full overflow-hidden rounded-xl bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai md:h-[380px]">
                    <img src="/testimoni/yudisium-dibimbing-sejak-awal.webp" alt="Tangkapan layar pesan grup: seorang pengguna berterima kasih karena dibimbing sejak awal peluncuran, menyebut permintaannya soal olah data SmartPLS akhirnya ditambahkan, dan mengabarkan kini sudah selesai serta mendaftar yudisium." width="589" height="1280" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-3 pb-3 pt-14 text-xs font-semibold text-white">
                      <Ikon nama="maximize2" className="size-3.5" />
                      {" Ketuk untuk baca utuh"}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col px-2 pb-1.5 pt-4">
                    <p className="font-heading text-base leading-snug md:text-[17px]">
                      {"Selesai, sudah mendaftar yudisium"}
                    </p>
                    <div className="mt-auto flex items-center gap-3 pt-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-sm font-bold text-brand-blue" aria-hidden="true">
                        {"A"}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {"Anggota grup"}
                        </p>
                        <p className="truncate text-xs text-muted-fg">
                          {"Pengguna sejak awal peluncuran"}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
                <article aria-roledescription="slide" aria-label="11 dari 11: Erwin" className="flex w-[80%] shrink-0 snap-start flex-col rounded-2xl border border-blue-100/70 bg-card p-3 text-brand-dark sm:w-[46%] shadow-[0_6px_22px_-10px_rgba(96,165,250,0.35)] dark:border-line dark:shadow-[0_6px_22px_-10px_rgba(96,165,250,0.18)] md:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_2.5rem)/3)] md:[transform:translateX(var(--geser))] md:transition-transform md:duration-500 md:ease-out motion-reduce:transition-none">
                  <button type="button" aria-label="Perbesar tangkapan layar testimoni Erwin" className="group relative block h-[340px] w-full overflow-hidden rounded-xl bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai md:h-[380px]">
                    <img src="/testimoni/erwin-penyusun-kuesioner.webp" alt="Tangkapan layar pesan grup: Erwin menanggapi fitur penyusun soal kuesioner otomatis, menyebut penyusunan instrumen penelitian jadi lebih cepat dan terarah tanpa perlu menyusun kuesioner dari awal." width="720" height="1565" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-3 pb-3 pt-14 text-xs font-semibold text-white">
                      <Ikon nama="maximize2" className="size-3.5" />
                      {" Ketuk untuk baca utuh"}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col px-2 pb-1.5 pt-4">
                    <p className="font-heading text-base leading-snug md:text-[17px]">
                      {"Kuesioner penelitian tersusun otomatis"}
                    </p>
                    <div className="mt-auto flex items-center gap-3 pt-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-sm font-bold text-brand-blue" aria-hidden="true">
                        {"E"}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {"Erwin"}
                        </p>
                        <p className="truncate text-xs text-muted-fg">
                          {"Tanggapan atas fitur penyusun soal kuesioner"}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
              <div className="mt-7 hidden justify-center gap-1.5 md:flex">
                <button type="button" aria-label="Ke posisi 1 dari 9" aria-current="true" className="h-1.5 rounded-full transition-all w-6 bg-ai">
                </button>
                <button type="button" aria-label="Ke posisi 2 dari 9" aria-current="false" className="h-1.5 rounded-full transition-all w-1.5 bg-line-kuat hover:bg-muted-fg">
                </button>
                <button type="button" aria-label="Ke posisi 3 dari 9" aria-current="false" className="h-1.5 rounded-full transition-all w-1.5 bg-line-kuat hover:bg-muted-fg">
                </button>
                <button type="button" aria-label="Ke posisi 4 dari 9" aria-current="false" className="h-1.5 rounded-full transition-all w-1.5 bg-line-kuat hover:bg-muted-fg">
                </button>
                <button type="button" aria-label="Ke posisi 5 dari 9" aria-current="false" className="h-1.5 rounded-full transition-all w-1.5 bg-line-kuat hover:bg-muted-fg">
                </button>
                <button type="button" aria-label="Ke posisi 6 dari 9" aria-current="false" className="h-1.5 rounded-full transition-all w-1.5 bg-line-kuat hover:bg-muted-fg">
                </button>
                <button type="button" aria-label="Ke posisi 7 dari 9" aria-current="false" className="h-1.5 rounded-full transition-all w-1.5 bg-line-kuat hover:bg-muted-fg">
                </button>
                <button type="button" aria-label="Ke posisi 8 dari 9" aria-current="false" className="h-1.5 rounded-full transition-all w-1.5 bg-line-kuat hover:bg-muted-fg">
                </button>
                <button type="button" aria-label="Ke posisi 9 dari 9" aria-current="false" className="h-1.5 rounded-full transition-all w-1.5 bg-line-kuat hover:bg-muted-fg">
                </button>
              </div>
            </div>
          </div>
        </section>
        <div className="mx-auto w-full max-w-3xl px-4">
          <p className="mt-0 text-center text-xs text-muted-fg">
            {"Bayar langsung tanpa daftar · aktif otomatis setelah pembayaran ·"}
            <Link className="font-semibold text-brand-blue" href="/dashboard/member">
              {"coba gratis dulu"}
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
