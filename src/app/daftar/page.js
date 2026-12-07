import Link from 'next/link';
import Ikon from '@/components/Ikon';
import DaftarAksi from '@/components/DaftarAksi';

export const metadata = { title: 'Selesaikan Skripsi Lebih Cepat dengan AI Riset | Mantra Riset' };

export default function Page() {
  return (
    <>
      <div className="min-h-dvh bg-surface">
        <DaftarAksi />
        <div className="sticky top-0 z-40 bg-ink text-white shadow-md">
          <div className="flex w-full flex-col items-center justify-between gap-3 px-4 py-3.5 text-center sm:flex-row sm:gap-6 sm:px-6 sm:text-left lg:px-10">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber-400 px-4 py-1.5 text-sm font-extrabold uppercase tracking-wider text-brand-dark shadow-sm sm:text-base">
              <Ikon nama="sparkles" className="size-4 sm:size-5" />
              {" Flash Sale"}
            </span>
            <p className="text-lg font-bold leading-snug sm:text-xl lg:text-2xl">
              <span className="block sm:inline">
                {"Harga promo sedang berlangsung"}
              </span>
              <span className="block text-amber-300 sm:inline">
                {"— amankan sebelum naik"}
              </span>
            </p>
            <button type="button" className="shrink-0 rounded-full bg-amber-400 px-6 py-2.5 text-base font-extrabold text-brand-dark shadow-md transition-transform hover:scale-105 hover:bg-amber-300 sm:text-lg">
              {"Ambil sekarang →"}
            </button>
          </div>
        </div>
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(37,99,235,0.12),transparent)]">
          </div>
          <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:pt-20">
            <div className="flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12">
              <div className="text-center lg:col-start-1 lg:row-start-1 lg:text-left">
                <span className="animate-fade-up inline-flex items-center gap-1.5 rounded-chip bg-brand-blue/10 px-3 py-1 text-xs font-semibold text-brand-blue">
                  <Ikon nama="sparkles" className="size-3.5" />
                  {" Platform AI Riset untuk Mahasiswa"}
                </span>
                <h1 className="animate-fade-up mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-brand-dark sm:text-5xl lg:text-6xl" style={{ animationDelay: "60ms" }}>
                  {"Selesaikan Skripsi"}
                  <span className="relative inline-block whitespace-nowrap text-brand-blue">
                    {"Lebih Cepat"}
                    <span aria-hidden="true" className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-brand-blue/30">
                    </span>
                  </span>
                  {"dengan Bantuan "}
                  <span className="text-brand-blue">
                    {"AI Riset"}
                  </span>
                </h1>
                <p className="animate-fade-up mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-fg lg:mx-0" style={{ animationDelay: "120ms" }}>
                  {"Cari referensi, susun struktur penelitian, pahami metodologi, dan tulis draf lebih efisien — dari proposal hingga publikasi. Semua dalam satu platform."}
                </p>
              </div>
              <div className="animate-fade-up lg:col-start-2 lg:row-span-2 lg:row-start-1" style={{ animationDelay: "150ms" }}>
                <div className="relative aspect-video w-full overflow-hidden rounded-card border border-line bg-ink shadow-soft-lg">
                  <button type="button" className="group absolute inset-0 size-full" aria-label="Putar video cara kerja">
                    <img src="https://i.ytimg.com/vi/f125tDq4HVs/hqdefault.jpg" alt="Cara kerja Mantra Riset" className="size-full object-cover opacity-90 transition group-hover:opacity-100" />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/10">
                      <span className="flex size-16 items-center justify-center rounded-full bg-white/95 shadow-lg transition group-hover:scale-110">
                        <Ikon nama="play" className="size-7 translate-x-0.5 fill-brand-blue text-brand-blue" />
                      </span>
                    </span>
                    <span className="absolute bottom-3 left-3 rounded-chip bg-black/55 px-2.5 py-1 text-xs font-semibold text-white">
                      {"▶ Tonton cara kerjanya (1 menit)"}
                    </span>
                  </button>
                </div>
              </div>
              <div className="lg:col-start-1 lg:row-start-2">
                <div className="flex flex-col gap-3 sm:flex-row animate-fade-up justify-center lg:justify-start">
                  <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 bg-brand-blue text-white hover:bg-brand-blue/90 h-12 px-7 text-base w-full sm:w-auto">
                    <Ikon nama="zap" className="size-4" />
                    {" Checkout Sekarang "}
                    <Ikon nama="arrow-right" className="size-4" />
                  </button>
                  <a href="https://wa.me/6285624948716?text=Halo%20Mantra%20Riset!%20Saya%20lihat%20iklannya%20dan%20tertarik.%20Boleh%20dijelaskan%20paketnya%3F" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 border border-line-kuat bg-card text-brand-dark hover:bg-secondary h-12 px-7 text-base w-full sm:w-auto">
                    <Ikon nama="message-circle" className="size-4" />
                    {" Tanya Admin"}
                  </a>
                </div>
                <div className="animate-fade-up mt-8 grid grid-cols-2 gap-3 text-left sm:grid-cols-4 lg:grid-cols-2" style={{ animationDelay: "240ms" }}>
                  <div className="flex items-start gap-2 rounded-lg border border-line bg-card/70 px-3 py-2.5">
                    <Ikon nama="users" className="mt-0.5 size-4 shrink-0 text-brand-blue" />
                    <span className="text-xs font-medium text-muted-fg">
                      {"Dipakai mahasiswa dari beragam perguruan tinggi"}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 rounded-lg border border-line bg-card/70 px-3 py-2.5">
                    <Ikon nama="shield-check" className="mt-0.5 size-4 shrink-0 text-brand-blue" />
                    <span className="text-xs font-medium text-muted-fg">
                      {"Pembayaran aman via QRIS"}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 rounded-lg border border-line bg-card/70 px-3 py-2.5">
                    <Ikon nama="graduation-cap" className="mt-0.5 size-4 shrink-0 text-brand-blue" />
                    <span className="text-xs font-medium text-muted-fg">
                      {"Dirancang untuk riset akademik"}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 rounded-lg border border-line bg-card/70 px-3 py-2.5">
                    <Ikon nama="badge-check" className="mt-0.5 size-4 shrink-0 text-brand-blue" />
                    <span className="text-xs font-medium text-muted-fg">
                      {"Keamanan & privasi data terjaga"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold text-brand-dark sm:text-3xl">
              {"Kenapa mahasiswa memilih Mantra Riset"}
            </h2>
            <p className="mt-3 text-muted-fg">
              {"Fokus pada hal yang benar-benar mempercepat penyelesaian penelitianmu."}
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="group rounded-card border border-line bg-card p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-line-kuat">
              <div className="flex size-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue transition group-hover:bg-brand-blue group-hover:text-white">
                <Ikon nama="search" className="size-5" />
              </div>
              <h3 className="mt-4 font-heading text-lg text-brand-dark">
                {"Temukan referensi lebih cepat"}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-fg">
                {"Cari ratusan jurnal relevan (Sinta/Scopus) dan unduh sitasi rapi siap pakai."}
              </p>
            </div>
            <div className="group rounded-card border border-line bg-card p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-line-kuat">
              <div className="flex size-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue transition group-hover:bg-brand-blue group-hover:text-white">
                <Ikon nama="flask-conical" className="size-5" />
              </div>
              <h3 className="mt-4 font-heading text-lg text-brand-dark">
                {"Pahami metodologi penelitian"}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-fg">
                {"Bantu menyusun kerangka, variabel, dan metode yang runut dan masuk akal."}
              </p>
            </div>
            <div className="group rounded-card border border-line bg-card p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-line-kuat">
              <div className="flex size-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue transition group-hover:bg-brand-blue group-hover:text-white">
                <Ikon nama="pen-line" className="size-5" />
              </div>
              <h3 className="mt-4 font-heading text-lg text-brand-dark">
                {"Susun draf lebih efisien"}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-fg">
                {"Bangun struktur Bab 1–5 dan draf awal, lalu poles sesuai arahan pembimbing."}
              </p>
            </div>
            <div className="group rounded-card border border-line bg-card p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-line-kuat">
              <div className="flex size-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue transition group-hover:bg-brand-blue group-hover:text-white">
                <Ikon nama="clock" className="size-5" />
              </div>
              <h3 className="mt-4 font-heading text-lg text-brand-dark">
                {"Hemat waktu, kejar deadline"}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-fg">
                {"Kurangi waktu riset manual yang melelahkan sehingga fokus ke penyempurnaan."}
              </p>
            </div>
            <div className="group rounded-card border border-line bg-card p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-line-kuat">
              <div className="flex size-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue transition group-hover:bg-brand-blue group-hover:text-white">
                <Ikon nama="book-open" className="size-5" />
              </div>
              <h3 className="mt-4 font-heading text-lg text-brand-dark">
                {"Rapikan sitasi & daftar pustaka"}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-fg">
                {"Sitasi otomatis dan konsisten antara kutipan dan daftar pustaka."}
              </p>
            </div>
            <div className="group rounded-card border border-line bg-card p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-line-kuat">
              <div className="flex size-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue transition group-hover:bg-brand-blue group-hover:text-white">
                <Ikon nama="award" className="size-5" />
              </div>
              <h3 className="mt-4 font-heading text-lg text-brand-dark">
                {"Dukung sampai publikasi"}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-fg">
                {"Ubah skripsi menjadi draf artikel ilmiah untuk jurnal Sinta/Scopus."}
              </p>
            </div>
          </div>
        </section>
        <section className="border-y border-line bg-card/50">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-extrabold text-brand-dark sm:text-3xl">
                {"Satu platform, semua kebutuhan riset"}
              </h2>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="flex items-center gap-2 rounded-lg border border-line bg-card px-4 py-3 text-sm font-semibold text-brand-dark">
                <Ikon nama="circle-check" className="size-4 shrink-0 text-ai" />
                {"AI Penelitian"}
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-line bg-card px-4 py-3 text-sm font-semibold text-brand-dark">
                <Ikon nama="circle-check" className="size-4 shrink-0 text-ai" />
                {"AI Skripsi"}
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-line bg-card px-4 py-3 text-sm font-semibold text-brand-dark">
                <Ikon nama="circle-check" className="size-4 shrink-0 text-ai" />
                {"AI Metodologi"}
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-line bg-card px-4 py-3 text-sm font-semibold text-brand-dark">
                <Ikon nama="circle-check" className="size-4 shrink-0 text-ai" />
                {"AI Jurnal"}
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-line bg-card px-4 py-3 text-sm font-semibold text-brand-dark">
                <Ikon nama="circle-check" className="size-4 shrink-0 text-ai" />
                {"AI Referensi"}
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-line bg-card px-4 py-3 text-sm font-semibold text-brand-dark">
                <Ikon nama="circle-check" className="size-4 shrink-0 text-ai" />
                {"AI Sitasi"}
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-line bg-card px-4 py-3 text-sm font-semibold text-brand-dark">
                <Ikon nama="circle-check" className="size-4 shrink-0 text-ai" />
                {"AI Analisis"}
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-line bg-card px-4 py-3 text-sm font-semibold text-brand-dark">
                <Ikon nama="circle-check" className="size-4 shrink-0 text-ai" />
                {"AI Publikasi"}
              </div>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold text-brand-dark sm:text-3xl">
              {"Cara kerjanya — 3 langkah"}
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="relative rounded-card border border-line bg-card p-6 shadow-soft">
              <div className="flex size-10 items-center justify-center rounded-full bg-brand-blue font-heading text-white">
                {"1"}
              </div>
              <h3 className="mt-4 font-heading text-lg text-brand-dark">
                {"Pilih paket"}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-fg">
                {"Tentukan paket yang paling sesuai dengan kebutuhan dan durasimu."}
              </p>
            </div>
            <div className="relative rounded-card border border-line bg-card p-6 shadow-soft">
              <div className="flex size-10 items-center justify-center rounded-full bg-brand-blue font-heading text-white">
                {"2"}
              </div>
              <h3 className="mt-4 font-heading text-lg text-brand-dark">
                {"Isi data & bayar"}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-fg">
                {"Isi nama, WhatsApp, dan email. Bayar aman via QRIS langsung di halaman ini."}
              </p>
            </div>
            <div className="relative rounded-card border border-line bg-card p-6 shadow-soft">
              <div className="flex size-10 items-center justify-center rounded-full bg-brand-blue font-heading text-white">
                {"3"}
              </div>
              <h3 className="mt-4 font-heading text-lg text-brand-dark">
                {"Aktif otomatis"}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-fg">
                {"Buat akun dengan email yang sama — paketmu langsung aktif dan siap dipakai."}
              </p>
            </div>
          </div>
        </section>
        <section className="py-14 md:py-20" aria-labelledby="testimoni-judul">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-xs font-semibold text-muted-fg">
                  <Ikon nama="message-circle" className="size-3.5" />
                  {" Testimoni asli pengguna"}
                </span>
                <h2 id="testimoni-judul" className="mt-3 font-heading text-2xl leading-tight text-brand-dark md:text-4xl">
                  {"Mereka sudah sampai garis akhir"}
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
        <section id="paket" className="scroll-mt-20 border-y border-line bg-card/50">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-1.5 rounded-chip bg-ai/10 px-3 py-1 text-xs font-semibold text-ai">
                <Ikon nama="sparkles" className="size-3.5" />
                {" Bayar langsung tanpa daftar dulu"}
              </span>
              <h2 className="mt-4 text-2xl font-extrabold text-brand-dark sm:text-3xl">
                {"Pilih paket yang paling pas"}
              </h2>
              <p className="mt-3 text-muted-fg">
                {"Klik paket untuk memilih — datanya langsung tersambung ke formulir di bawah."}
              </p>
            </div>
            <div className="mt-12 grid items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-4">
              <button className="relative flex flex-col rounded-card border bg-card p-6 text-left shadow-soft transition hover:-translate-y-1 hover:border-line-kuat border-line">
                <h3 className="mt-1 font-heading text-lg text-brand-dark">
                  {"Mahasiswa"}
                </h3>
                <p className="mt-1 min-h-[40px] text-xs text-muted-fg">
                  {"Mulai cepat & terjangkau untuk skripsi"}
                </p>
                <div className="mt-3">
                  <div className="text-3xl font-extrabold text-brand-dark">
                    {"Rp 109.000"}
                  </div>
                  <p className="text-xs text-muted-fg">
                    {"/ "}
                    {"bulan"}
                    {" · setara "}
                    {"Rp 109.000"}
                    {"/bln"}
                  </p>
                </div>
                <ul className="mt-4 flex-1 space-y-2">
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 text-ai" />
                    {"Studio Skripsi (Bab 1–5)"}
                  </li>
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 text-ai" />
                    {"Cari & unduh ratusan sitasi"}
                  </li>
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 text-ai" />
                    {"Parafrase & Lab Revisi"}
                  </li>
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 text-ai" />
                    {"Cek Plagiasi (kemiripan)"}
                  </li>
                </ul>
                <span className="mt-5 inline-flex w-full items-center justify-center gap-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition bg-brand-blue/10 text-brand-blue">
                  {"Pilih Paket "}
                  <Ikon nama="arrow-right" className="size-4" />
                </span>
              </button>
              <button className="relative flex flex-col rounded-card border bg-card p-6 text-left transition hover:-translate-y-1 hover:border-line-kuat border-brand-blue ring-2 ring-brand-blue/25 sm:scale-[1.03] shadow-soft-lg">
                <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-chip px-3 py-1 text-xs font-bold text-white shadow bg-brand-blue">
                  <Ikon nama="star" className="size-3.5" />
                  {"Paling Populer"}
                </span>
                <h3 className="mt-1 font-heading text-lg text-brand-dark">
                  {"Profesor"}
                </h3>
                <p className="mt-1 min-h-[40px] text-xs text-muted-fg">
                  {"Semua fitur + S2/S3 & jurnal ilmiah"}
                </p>
                <div className="mt-3">
                  <div className="text-3xl font-extrabold text-brand-dark">
                    {"Rp 159.000"}
                  </div>
                  <p className="text-xs text-muted-fg">
                    {"/ "}
                    {"bulan"}
                    {" · setara "}
                    {"Rp 159.000"}
                    {"/bln"}
                  </p>
                </div>
                <ul className="mt-4 flex-1 space-y-2">
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 text-brand-blue" />
                    {"Skripsi + semua fitur Mahasiswa"}
                  </li>
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 text-brand-blue" />
                    {"Tesis (S2) & Disertasi (S3)"}
                  </li>
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 text-brand-blue" />
                    {"Artikel Sinta & Scopus"}
                  </li>
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 text-brand-blue" />
                    {"Cek kecocokan & ubah referensi"}
                  </li>
                </ul>
                <span className="mt-5 inline-flex w-full items-center justify-center gap-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition bg-brand-blue text-white">
                  {"Terpilih "}
                  <Ikon nama="circle-check" className="size-4" />
                </span>
              </button>
              <button className="relative flex flex-col rounded-card border bg-card p-6 text-left shadow-soft transition hover:-translate-y-1 hover:border-line-kuat border-ai/60">
                <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-chip px-3 py-1 text-xs font-bold text-white shadow bg-ai">
                  <Ikon nama="badge-check" className="size-3.5" />
                  {"Best Value"}
                </span>
                <h3 className="mt-1 font-heading text-lg text-brand-dark">
                  {"Profesor 3 Bulan"}
                </h3>
                <p className="mt-1 min-h-[40px] text-xs text-muted-fg">
                  {"Hemat untuk pengerjaan sampai tuntas"}
                </p>
                <div className="mt-3">
                  <div className="text-3xl font-extrabold text-brand-dark">
                    {"Rp 450.000"}
                  </div>
                  <p className="text-xs text-muted-fg">
                    {"/ "}
                    {"3 bulan"}
                    {" · setara "}
                    {"Rp 150.000"}
                    {"/bln"}
                  </p>
                </div>
                <ul className="mt-4 flex-1 space-y-2">
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 text-ai" />
                    {"Semua fitur Profesor"}
                  </li>
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 text-ai" />
                    {"Kuota 3 bulan penuh"}
                  </li>
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 text-ai" />
                    {"Lebih hemat per bulan"}
                  </li>
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 text-ai" />
                    {"Prioritas dukungan"}
                  </li>
                </ul>
                <span className="mt-5 inline-flex w-full items-center justify-center gap-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition bg-brand-blue/10 text-brand-blue">
                  {"Pilih Paket "}
                  <Ikon nama="arrow-right" className="size-4" />
                </span>
              </button>
              <button className="relative flex flex-col rounded-card border bg-card p-6 text-left shadow-soft transition hover:-translate-y-1 hover:border-line-kuat border-line">
                <h3 className="mt-1 font-heading text-lg text-brand-dark">
                  {"Profesor 6 Bulan"}
                </h3>
                <p className="mt-1 min-h-[40px] text-xs text-muted-fg">
                  {"Pendampingan penuh hingga publikasi"}
                </p>
                <div className="mt-3">
                  <div className="text-3xl font-extrabold text-brand-dark">
                    {"Rp 900.000"}
                  </div>
                  <p className="text-xs text-muted-fg">
                    {"/ "}
                    {"6 bulan"}
                    {" · setara "}
                    {"Rp 150.000"}
                    {"/bln"}
                  </p>
                </div>
                <ul className="mt-4 flex-1 space-y-2">
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 text-ai" />
                    {"Semua fitur Profesor"}
                  </li>
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 text-ai" />
                    {"Kuota 6 bulan penuh"}
                  </li>
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 text-ai" />
                    {"Harga per bulan termurah"}
                  </li>
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 text-ai" />
                    {"Cocok riset intensif"}
                  </li>
                </ul>
                <span className="mt-5 inline-flex w-full items-center justify-center gap-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition bg-brand-blue/10 text-brand-blue">
                  {"Pilih Paket "}
                  <Ikon nama="arrow-right" className="size-4" />
                </span>
              </button>
            </div>
            <div className="mx-auto mt-8 max-w-2xl rounded-xl border border-line bg-card/60 p-4">
              <p className="text-sm font-semibold text-brand-dark">
                {"Cocok untuk penelitian seperti apa?"}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-fg">
                {"Paling matang untuk penelitian "}
                <b className="text-brand-dark">
                  {"sosial, pendidikan, ekonomi/manajemen, hukum, dan kesehatan"}
                </b>
                {" — yang datanya dari kuesioner, wawancara, atau studi kepustakaan."}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted-fg">
                {"Untuk "}
                <b className="text-brand-dark">
                  {"teknik & sains"}
                </b>
                {" (machine learning, rancang bangun alat, eksperimen laboratorium), Mantra membantu kerangka, referensi, dan penulisannya — tetapi"}
                <b className="text-brand-dark">
                  {" kedalaman teknisnya tetap kamu isi sendiri"}
                </b>
                {", karena AI tidak menjalankan model atau percobaanmu."}
              </p>
            </div>
            <div className="mt-10 flex justify-center">
              <div className="flex flex-col gap-3 sm:flex-row">
                <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 bg-brand-blue text-white hover:bg-brand-blue/90 h-12 px-7 text-base w-full sm:w-auto">
                  <Ikon nama="zap" className="size-4" />
                  {" Checkout Sekarang "}
                  <Ikon nama="arrow-right" className="size-4" />
                </button>
                <a href="https://wa.me/6285624948716?text=Halo%20Mantra%20Riset!%20Saya%20lihat%20iklannya%20dan%20tertarik.%20Boleh%20dijelaskan%20paketnya%3F" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 border border-line-kuat bg-card text-brand-dark hover:bg-secondary h-12 px-7 text-base w-full sm:w-auto">
                  <Ikon nama="message-circle" className="size-4" />
                  {" Tanya Admin"}
                </a>
              </div>
            </div>
          </div>
        </section>
        <section id="daftar-form" className="scroll-mt-16">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="order-2 lg:order-1">
                <h2 className="text-2xl font-extrabold text-brand-dark sm:text-3xl">
                  {"Amankan paketmu sekarang"}
                </h2>
                <p className="mt-3 text-muted-fg">
                  {"Isi data di formulir, bayar via QRIS, dan mulai kerjakan penelitianmu hari ini juga. Tanpa berpindah halaman."}
                </p>
                <ul className="mt-6 space-y-3">
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="shield-check" className="mt-0.5 size-4 shrink-0 text-ai" />
                    {"Proses aman & cepat via QRIS"}
                  </li>
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="shield-check" className="mt-0.5 size-4 shrink-0 text-ai" />
                    {"Paket aktif otomatis setelah bayar"}
                  </li>
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="shield-check" className="mt-0.5 size-4 shrink-0 text-ai" />
                    {"Data hanya untuk keperluan layanan"}
                  </li>
                  <li className="flex items-start gap-2 text-sm text-brand-dark">
                    <Ikon nama="shield-check" className="mt-0.5 size-4 shrink-0 text-ai" />
                    {"Dukungan tersedia bila butuh bantuan"}
                  </li>
                </ul>
                <div className="mt-8">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-fg">
                    {"Dari tangkapan layar pengguna di atas"}
                  </p>
                  <ul className="mt-3 space-y-3">
                    <li className="flex items-start gap-3 rounded-card border border-line bg-card p-4 shadow-soft">
                      <Ikon nama="badge-check" className="mt-0.5 size-4 shrink-0 text-brand-blue/70" />
                      <span className="text-sm leading-relaxed text-brand-dark">
                        <span className="font-semibold">
                          {"Setia"}
                        </span>
                        {" — "}
                        {"Seminar proposal sukses, hasil maksimal"}
                      </span>
                    </li>
                    <li className="flex items-start gap-3 rounded-card border border-line bg-card p-4 shadow-soft">
                      <Ikon nama="badge-check" className="mt-0.5 size-4 shrink-0 text-brand-blue/70" />
                      <span className="text-sm leading-relaxed text-brand-dark">
                        <span className="font-semibold">
                          {"Edrd"}
                        </span>
                        {" — "}
                        {"Skripsi 3 tahun mandek akhirnya selesai"}
                      </span>
                    </li>
                    <li className="flex items-start gap-3 rounded-card border border-line bg-card p-4 shadow-soft">
                      <Ikon nama="badge-check" className="mt-0.5 size-4 shrink-0 text-brand-blue/70" />
                      <span className="text-sm leading-relaxed text-brand-dark">
                        <span className="font-semibold">
                          {"Lolita"}
                        </span>
                        {" — "}
                        {"Dinyatakan lulus — M.Pd"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="rounded-card border border-line bg-card p-6 shadow-soft-lg sm:p-7">
                  <h3 className="font-heading text-xl text-brand-dark">
                    {"Daftar & Aktifkan Paket"}
                  </h3>
                  <p className="mt-1 text-sm text-muted-fg">
                    {"Isi data di bawah — hanya perlu satu menit."}
                  </p>
                  <div className="mt-5 space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-sm font-semibold text-brand-dark peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="lp-nama">
                        {"Nama Lengkap"}
                      </label>
                      <input className="flex h-11 w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 text-sm text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50" id="lp-nama" placeholder="Nama sesuai identitas" autoComplete="name" value="" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-semibold text-brand-dark peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="lp-wa">
                        {"Nomor WhatsApp Aktif"}
                      </label>
                      <input className="flex h-11 w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 text-sm text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50" id="lp-wa" inputMode="numeric" placeholder="08xxxxxxxxxx" autoComplete="tel" value="" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-semibold text-brand-dark peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="lp-email">
                        {"Email "}
                        <span className="font-normal text-muted-fg">
                          {"(untuk aktivasi akun)"}
                        </span>
                      </label>
                      <input type="email" className="flex h-11 w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 text-sm text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50" id="lp-email" placeholder="email@contoh.com" autoComplete="email" value="" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-semibold text-brand-dark peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        {"Pilih Paket"}
                      </label>
                      <div className="grid gap-2">
                        <button type="button" className="flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left transition border-line hover:border-brand-blue/40">
                          <span className="flex items-center gap-2">
                            <span className="flex size-4 items-center justify-center rounded-full border border-muted">
                            </span>
                            <span className="text-sm font-semibold text-brand-dark">
                              {"Mahasiswa"}
                            </span>
                          </span>
                          <span className="text-sm font-bold text-brand-dark">
                            {"Rp 109.000"}
                          </span>
                        </button>
                        <button type="button" className="flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left transition border-brand-blue bg-brand-blue/5">
                          <span className="flex items-center gap-2">
                            <span className="flex size-4 items-center justify-center rounded-full border border-brand-blue">
                              <span className="size-2 rounded-full bg-brand-blue">
                              </span>
                            </span>
                            <span className="text-sm font-semibold text-brand-dark">
                              {"Profesor"}
                            </span>
                            <span className="rounded-chip px-1.5 py-0.5 text-[10px] font-bold bg-brand-blue/10 text-brand-blue">
                              {"Paling Populer"}
                            </span>
                          </span>
                          <span className="text-sm font-bold text-brand-dark">
                            {"Rp 159.000"}
                          </span>
                        </button>
                        <button type="button" className="flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left transition border-line hover:border-brand-blue/40">
                          <span className="flex items-center gap-2">
                            <span className="flex size-4 items-center justify-center rounded-full border border-muted">
                            </span>
                            <span className="text-sm font-semibold text-brand-dark">
                              {"Profesor 3 Bulan"}
                            </span>
                            <span className="rounded-chip px-1.5 py-0.5 text-[10px] font-bold bg-ai/10 text-ai">
                              {"Best Value"}
                            </span>
                          </span>
                          <span className="text-sm font-bold text-brand-dark">
                            {"Rp 450.000"}
                          </span>
                        </button>
                        <button type="button" className="flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left transition border-line hover:border-brand-blue/40">
                          <span className="flex items-center gap-2">
                            <span className="flex size-4 items-center justify-center rounded-full border border-muted">
                            </span>
                            <span className="text-sm font-semibold text-brand-dark">
                              {"Profesor 6 Bulan"}
                            </span>
                          </span>
                          <span className="text-sm font-bold text-brand-dark">
                            {"Rp 900.000"}
                          </span>
                        </button>
                      </div>
                    </div>
                    <label className="flex items-start gap-2 text-xs text-muted-fg">
                      <input type="checkbox" className="mt-0.5 size-4 shrink-0 accent-brand-blue" />
                      <span>
                        {"Saya menyetujui"}
                        <Link href="/syarat" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-blue underline">
                          {"Syarat & Ketentuan"}
                        </Link>
                        {"dan"}
                        <Link href="/privasi" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-blue underline">
                          {"Kebijakan Privasi"}
                        </Link>
                        {"."}
                      </span>
                    </label>
                    <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 bg-brand-blue text-white hover:bg-brand-blue/90 h-12 px-7 text-base w-full">
                      <Ikon nama="zap" className="size-4" />
                      {" Aktifkan Paket Saya · "}
                      {"Rp 159.000"}
                      <Ikon nama="arrow-right" className="size-4" />
                    </button>
                    <a href="https://wa.me/6285624948716?text=Halo%20Mantra%20Riset!%20Saya%20lihat%20iklannya%20dan%20tertarik.%20Boleh%20dijelaskan%20paketnya%3F" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 text-sm font-semibold text-brand-dark hover:text-brand-blue">
                      <Ikon nama="message-circle" className="size-4" />
                      {" Masih ragu? Tanya Admin dulu"}
                    </a>
                    <p className="text-center text-[11px] text-muted-fg">
                      {"Pembayaran QRIS aman. Setelah lunas, kamu diarahkan membuat akun dan paket otomatis aktif."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="border-t border-line bg-card/50">
          <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
            <h2 className="text-center text-2xl font-extrabold text-brand-dark sm:text-3xl">
              {"Pertanyaan yang sering diajukan"}
            </h2>
            <div className="mt-8 space-y-3">
              <div className="rounded-card border border-line bg-card shadow-soft">
                <button className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left">
                  <span className="font-semibold text-brand-dark">
                    {"Apakah Mantra Riset menjamin saya pasti lulus atau di-ACC?"}
                  </span>
                  <Ikon nama="chevron-down" className="size-5 shrink-0 text-muted-fg transition rotate-180" />
                </button>
                <p className="px-5 pb-4 text-sm leading-relaxed text-muted-fg">
                  {"Tidak. Mantra Riset adalah alat bantu riset yang mempercepat pencarian referensi, penyusunan struktur, dan penulisan draf. Hasil akhir tetap bergantung pada proses bimbingan dan penyempurnaan yang kamu lakukan."}
                </p>
              </div>
              <div className="rounded-card border border-line bg-card shadow-soft">
                <button className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left">
                  <span className="font-semibold text-brand-dark">
                    {"Bagaimana cara membayar?"}
                  </span>
                  <Ikon nama="chevron-down" className="size-5 shrink-0 text-muted-fg transition" />
                </button>
              </div>
              <div className="rounded-card border border-line bg-card shadow-soft">
                <button className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left">
                  <span className="font-semibold text-brand-dark">
                    {"Apakah paket langsung aktif setelah bayar?"}
                  </span>
                  <Ikon nama="chevron-down" className="size-5 shrink-0 text-muted-fg transition" />
                </button>
              </div>
              <div className="rounded-card border border-line bg-card shadow-soft">
                <button className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left">
                  <span className="font-semibold text-brand-dark">
                    {"Apakah data saya aman?"}
                  </span>
                  <Ikon nama="chevron-down" className="size-5 shrink-0 text-muted-fg transition" />
                </button>
              </div>
              <div className="rounded-card border border-line bg-card shadow-soft">
                <button className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left">
                  <span className="font-semibold text-brand-dark">
                    {"Untuk jenjang apa saja?"}
                  </span>
                  <Ikon nama="chevron-down" className="size-5 shrink-0 text-muted-fg transition" />
                </button>
              </div>
            </div>
            <div className="mt-8 flex justify-center">
              <div className="flex flex-col gap-3 sm:flex-row">
                <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 bg-brand-blue text-white hover:bg-brand-blue/90 h-12 px-7 text-base w-full sm:w-auto">
                  <Ikon nama="zap" className="size-4" />
                  {" Checkout Sekarang "}
                  <Ikon nama="arrow-right" className="size-4" />
                </button>
                <a href="https://wa.me/6285624948716?text=Halo%20Mantra%20Riset!%20Saya%20lihat%20iklannya%20dan%20tertarik.%20Boleh%20dijelaskan%20paketnya%3F" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 border border-line-kuat bg-card text-brand-dark hover:bg-secondary h-12 px-7 text-base w-full sm:w-auto">
                  <Ikon nama="message-circle" className="size-4" />
                  {" Tanya Admin"}
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
          <h2 className="text-2xl font-extrabold text-brand-dark sm:text-3xl">
            {"Mulai selesaikan penelitianmu hari ini"}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-fg">
            {"Jangan tunda lagi. Pilih paket, isi data, dan aktifkan paketmu sekarang."}
          </p>
          <div className="mt-6 flex justify-center">
            <div className="flex flex-col gap-3 sm:flex-row">
              <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 bg-brand-blue text-white hover:bg-brand-blue/90 h-12 px-7 text-base w-full sm:w-auto">
                <Ikon nama="zap" className="size-4" />
                {" Checkout Sekarang "}
                <Ikon nama="arrow-right" className="size-4" />
              </button>
              <a href="https://wa.me/6285624948716?text=Halo%20Mantra%20Riset!%20Saya%20lihat%20iklannya%20dan%20tertarik.%20Boleh%20dijelaskan%20paketnya%3F" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 border border-line-kuat bg-card text-brand-dark hover:bg-secondary h-12 px-7 text-base w-full sm:w-auto">
                <Ikon nama="message-circle" className="size-4" />
                {" Tanya Admin"}
              </a>
            </div>
          </div>
        </section>
        <footer className="border-t border-line bg-card">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 pb-24 text-xs text-muted-fg sm:flex-row sm:px-6 lg:pb-6">
            <span className="flex items-center gap-1.5 font-heading text-brand-dark">
              <Ikon nama="sparkles" className="size-4 text-brand-blue" />
              {" Mantra Riset"}
            </span>
            <div className="flex items-center gap-4">
              <Link href="/syarat" className="hover:text-brand-blue">
                {"Syarat"}
              </Link>
              <Link href="/privasi" className="hover:text-brand-blue">
                {"Privasi"}
              </Link>
              <Link href="/kontak" className="hover:text-brand-blue">
                {"Kontak"}
              </Link>
            </div>
            <span>
              {"© "}
              {"2026"}
              {" Mantra Riset"}
            </span>
          </div>
        </footer>
        <div className="fixed inset-x-0 bottom-0 z-50 transition-transform duration-300 ease-out translate-y-full">
          <div className="mx-auto max-w-4xl px-3 pb-3">
            <div className="flex items-center gap-2 rounded-xl border border-line bg-card/95 px-3 py-2.5 shadow-soft-lg backdrop-blur sm:gap-3 sm:px-4">
              <span className="hidden flex-1 text-sm font-semibold text-brand-dark md:block">
                {"Mulai Skripsi Lebih Mudah Bersama Mantra Riset 🚀"}
              </span>
              <a href="https://wa.me/6285624948716?text=Halo%20Mantra%20Riset!%20Saya%20lihat%20iklannya%20dan%20tertarik.%20Boleh%20dijelaskan%20paketnya%3F" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 border border-line-kuat bg-card text-brand-dark hover:bg-secondary h-9 px-4 text-[13px] flex-1 md:flex-none">
                <Ikon nama="message-circle" className="size-4" />
                {" Tanya Admin"}
              </a>
              <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 bg-brand-blue text-white hover:bg-brand-blue/90 h-9 px-4 text-[13px] flex-1 md:flex-none">
                <Ikon nama="zap" className="size-4" />
                {" Checkout Sekarang"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
