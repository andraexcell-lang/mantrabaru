import Link from 'next/link';
import Ikon from '@/components/Ikon';
import AkordeonRiset from '@/components/AkordeonRiset';
import InteraksiPublik from '@/components/InteraksiPublik';
import PublikAksi from '@/components/PublikAksi';

export const metadata = { title: "Mantra Riset — AI Skripsi, Tesis, Disertasi & Jurnal (Sinta/Scopus)" };

const FAQ_A = [
  { q: "Apakah saya perlu paham prompt AI untuk memakai Mantra Riset?", a: "Tidak. Cukup isi data sederhana seperti judul, jurusan, dan kampus, lalu sistem yang menyusun prompt di balik layar. Kamu juga bisa memakai perintah pintas seperti /judul atau /skripsi langsung dari chat." },
  { q: "Apakah hasilnya sesuai format kampus saya?", a: "Ya. Hasil menyesuaikan pedoman kampus yang kamu unggah atau pilih, mulai dari sistematika bab, gaya sitasi, sampai aturan margin dan penomoran halaman." },
  { q: "Dari mana referensi jurnalnya berasal? Apakah bisa dipertanggungjawabkan?", a: "Metadata artikel diambil dari sumber ber-DOI (Crossref, OpenAlex, DOAJ) dan direktori SINTA. Setiap kutipan bisa kamu periksa lewat fitur Verifikasi Referensi beserta tautan ke sumber aslinya." },
  { q: "Apakah AI menggantikan dosen pembimbing saya?", a: "Tidak. Mantra Riset adalah alat bantu penulisan. Arahan akademik tetap milik dosen pembimbing, dan hasil generate adalah draf yang wajib kamu periksa dan sesuaikan." },
  { q: "Bagaimana sistem kreditnya?", a: "Kredit dipotong sesuai pekerjaan: sekali per bab untuk penulisan, dan per dokumen untuk cek plagiasi. Rincian biaya tampil sebelum kamu menekan tombol, dan kredit tidak hangus selama langganan aktif." },
  { q: "Bisa dipakai untuk apa saja selain skripsi?", a: "Bisa untuk tesis (S2), disertasi (S3), artikel jurnal SINTA & Scopus, Karil Universitas Terbuka, sampai menyusun proposal dan presentasi PPT." },
  { q: "Apakah tulisannya akan terdeteksi plagiat atau AI?", a: "Kami menyediakan alat parafrase, verifikasi sitasi, dan cek plagiasi untuk membantu menurunkan kemiripan. Tidak ada jaminan skor, karena hasilnya bergantung pada naskahmu." },
  { q: "Data saya aman? Apakah tulisan saya bisa terbaca orang lain?", a: "Dokumen disimpan terenkripsi dan hanya bisa diakses oleh akunmu. Kami memblokir crawler AI agar datamu tidak dipakai melatih model lain, dan laporan plagiasi dihapus otomatis setelah 60 hari." },
  { q: "Apakah ada kebijakan refund?", a: "Refund mengikuti kebijakan pada halaman Kebijakan Refund. Sesi bimbingan mentor tidak dapat dikembalikan, sedangkan pembatalan sebelum jadwal bisa dijadwalkan ulang." },
  { q: "Bagaimana cara menghubungi tim Mantra Riset?", a: "Kamu bisa memakai tombol WhatsApp Admin, mengirim email ke official@mantrariset.com, atau membuka halaman Kontak untuk kanal lainnya." },
];

export default function Page() {
  return (
    <>
      <InteraksiPublik />
      <PublikAksi />
      <section className="relative overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 text-center md:pt-24">
          <div className="animate-fade-up">
            <p className="mr-eyebrow">
              {"Platform AI untuk penelitian"}
            </p>
            <h1 className="mr-h1 mx-auto mt-4 max-w-4xl">
              {"Riset lebih cepat,"}
              <span className="text-brand-blue">
                {"skripsi"}
              </span>
              {" lebih mudah."}
            </h1>
            <p className="mr-lead mx-auto mt-6 max-w-2xl">
              {"Mantra Riset membantu mahasiswa dan peneliti menyusun skripsi, tesis, disertasi, hingga artikel ilmiah dengan referensi valid dan dapat diverifikasi."}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3">
              <Link className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 bg-brand-blue text-white hover:bg-brand-blue/90 h-12 px-7 text-base" href="/dashboard/member">
                {"Mulai Gratis"}
              </Link>
              <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 h-12 px-7 text-base text-brand-blue hover:bg-brand-blue/10">
                <Ikon nama="circle-play" className="size-5" />
                {" Lihat cara kerja"}
              </button>
            </div>
            <p className="mt-4 text-sm text-muted-fg">
              {"Langsung masuk ruang kerjanya — tanpa daftar, tanpa login."}
            </p>
          </div>
        </div>
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 mt-12 max-w-5xl md:mt-16">
          <div className="animate-fade-up w-full min-w-0" style={{ animationDelay: "140ms" }}>
            <div className="w-full overflow-hidden rounded-[22px] border border-line/70 bg-card shadow-produk">
              <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
                <div className="hidden shrink-0 items-center gap-1.5 sm:flex" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-[#FF5F57]">
                  </span>
                  <span className="size-2.5 rounded-full bg-[#FEBC2E]">
                  </span>
                  <span className="size-2.5 rounded-full bg-[#28C840]">
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="flex size-6 items-center justify-center rounded-md bg-brand-blue text-[11px] font-bold text-white">
                    {"M"}
                  </span>
                  <span className="text-[13px] font-heading font-bold text-brand-dark">
                    {"Mantra"}
                    <span className="text-brand-blue">
                      {"Riset"}
                    </span>
                  </span>
                </div>
                <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-lg border border-line bg-surface/60 px-2.5 py-1.5">
                  <Ikon nama="search" className="size-3 shrink-0 text-muted" />
                  <span className="truncate text-[10px] text-muted">
                    {"Cari proyek…"}
                  </span>
                </div>
                <span className="hidden shrink-0 items-center gap-1 rounded-full bg-success/10 px-2 py-1 text-[10px] font-semibold text-success sm:flex">
                  <Ikon nama="zap" className="size-3" />
                  {" Unlimited"}
                </span>
                <Ikon nama="bell" className="size-3.5 shrink-0 text-muted" />
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white">
                  {"T"}
                </span>
              </div>
              <div className="flex">
                <div className="hidden w-40 shrink-0 space-y-0.5 border-r border-line p-2.5 md:block">
                  <div className="flex items-center gap-2 rounded-md px-2 py-1 text-[10px] font-medium text-muted-fg">
                    <Ikon nama="lightbulb" className="size-3 shrink-0" />
                    {"Brainstorming Judul"}
                  </div>
                  <div className="flex items-center gap-2 rounded-md px-2 py-1 text-[10px] font-medium text-muted-fg">
                    <Ikon nama="file-text" className="size-3 shrink-0" />
                    {"Proyek Penelitian"}
                  </div>
                  <div className="flex items-center gap-2 rounded-md px-2 py-1 text-[10px] font-medium text-muted-fg">
                    <Ikon nama="upload" className="size-3 shrink-0" />
                    {"Impor Skripsi"}
                  </div>
                  <div className="flex items-center gap-2 rounded-md px-2 py-1 text-[10px] font-medium text-muted-fg">
                    <Ikon nama="library" className="size-3 shrink-0" />
                    {"Cari Artikel"}
                  </div>
                  <div className="flex items-center gap-2 rounded-md px-2 py-1 text-[10px] font-medium text-muted-fg">
                    <Ikon nama="shield-check" className="size-3 shrink-0" />
                    {"Cek Plagiasi"}
                  </div>
                  <div className="flex items-center gap-2 rounded-md px-2 py-1 text-[10px] font-medium text-muted-fg">
                    <Ikon nama="credit-card" className="size-3 shrink-0" />
                    {"Billing"}
                  </div>
                  <div className="flex items-center gap-2 rounded-md px-2 py-1 text-[10px] font-medium text-muted-fg">
                    <Ikon nama="flask-conical" className="size-3 shrink-0" />
                    {"Lab Revisi"}
                  </div>
                  <div className="flex items-center gap-2 rounded-md px-2 py-1 text-[10px] font-medium text-muted-fg">
                    <Ikon nama="monitor-play" className="size-3 shrink-0" />
                    {"Video Tutorial"}
                  </div>
                  <div className="flex items-center gap-2 rounded-md px-2 py-1 text-[10px] font-medium text-muted-fg">
                    <Ikon nama="quote" className="size-3 shrink-0" />
                    {"Parafrase"}
                  </div>
                  <div className="flex items-center gap-2 rounded-md px-2 py-1 text-[10px] font-medium text-muted-fg">
                    <Ikon nama="presentation" className="size-3 shrink-0" />
                    {"Generate PPT"}
                  </div>
                </div>
                <div className="min-w-0 flex-1 space-y-3 bg-surface/40 p-3">
                  <div className="flex items-center justify-between gap-2 rounded-xl bg-brand-blue p-3">
                    <div className="min-w-0">
                      <p className="text-[9px] text-white/70">
                        {"Paket kamu"}
                      </p>
                      <p className="text-sm font-heading font-bold leading-tight text-white">
                        {"Tahunan"}
                      </p>
                      <p className="text-[9px] text-white/80">
                        {"Kredit AI tanpa batas"}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className="hidden items-center gap-1 rounded-md bg-[#25D366] px-2 py-1 text-[9px] font-semibold text-white sm:flex">
                        <Ikon nama="message-circle" className="size-2.5" />
                        {" Gabung Grup WA"}
                      </span>
                      <span className="rounded-md bg-card px-2 py-1 text-[9px] font-semibold text-brand-blue">
                        {"Upgrade Paket"}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="mb-1.5 text-xs font-heading font-bold text-brand-dark">
                      {"Mulai Buat Karya"}
                    </p>
                    <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5">
                      <div className="rounded-lg border border-line bg-card p-1.5">
                        <span className="flex size-6 items-center justify-center rounded-lg text-brand-blue bg-brand-blue/10">
                          <Ikon nama="file-text" className="size-3" />
                        </span>
                        <p className="mt-1 text-[9px] font-semibold leading-tight text-brand-dark">
                          {"Skripsi"}
                        </p>
                        <p className="text-[8px] leading-tight text-muted-fg">
                          {"S1 — Bab 1-5 lengkap"}
                        </p>
                      </div>
                      <div className="rounded-lg border border-line bg-card p-1.5">
                        <span className="flex size-6 items-center justify-center rounded-lg text-ai bg-ai/10">
                          <Ikon nama="graduation-cap" className="size-3" />
                        </span>
                        <p className="mt-1 text-[9px] font-semibold leading-tight text-brand-dark">
                          {"Tesis"}
                        </p>
                        <p className="text-[8px] leading-tight text-muted-fg">
                          {"S2 — analisis kritis"}
                        </p>
                      </div>
                      <div className="rounded-lg border border-line bg-card p-1.5">
                        <span className="flex size-6 items-center justify-center rounded-lg text-accent bg-accent/10">
                          <Ikon nama="book-marked" className="size-3" />
                        </span>
                        <p className="mt-1 text-[9px] font-semibold leading-tight text-brand-dark">
                          {"Disertasi"}
                        </p>
                        <p className="text-[8px] leading-tight text-muted-fg">
                          {"S3 — novelty kuat"}
                        </p>
                      </div>
                      <div className="rounded-lg border border-line bg-card p-1.5">
                        <span className="flex size-6 items-center justify-center rounded-lg text-success bg-success/10">
                          <Ikon nama="award" className="size-3" />
                        </span>
                        <p className="mt-1 text-[9px] font-semibold leading-tight text-brand-dark">
                          {"Artikel Sinta"}
                        </p>
                        <p className="text-[8px] leading-tight text-muted-fg">
                          {"Jurnal terakreditasi"}
                        </p>
                      </div>
                      <div className="rounded-lg border border-line bg-card p-1.5">
                        <span className="flex size-6 items-center justify-center rounded-lg text-brand-blue bg-brand-blue/10">
                          <Ikon nama="globe" className="size-3" />
                        </span>
                        <p className="mt-1 text-[9px] font-semibold leading-tight text-brand-dark">
                          {"Artikel Scopus"}
                        </p>
                        <p className="text-[8px] leading-tight text-muted-fg">
                          {"Jurnal internasional"}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <p className="text-xs font-heading font-bold text-brand-dark">
                        {"Proyek Terakhir"}
                      </p>
                      <span className="flex items-center gap-1 rounded-md border border-line bg-card px-1.5 py-0.5 text-[9px] font-semibold text-muted-fg">
                        <Ikon nama="plus" className="size-2.5" />
                        {" Proyek Baru"}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 rounded-lg border border-line bg-card p-2">
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[10px] font-semibold text-brand-dark">
                            {"Pengaruh Kualitas Data GNSS, Metode Pengolahan, dan Tipe Antena…"}
                          </p>
                          <p className="text-[8px] text-muted">
                            {"Diperbarui 12 Juli 2026"}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-md bg-secondary px-1.5 py-0.5 text-[8px] font-semibold text-muted-fg">
                          {"Skripsi"}
                        </span>
                        <Ikon nama="trash2" className="size-3 shrink-0 text-muted" />
                      </div>
                      <div className="flex items-center gap-2 rounded-lg border border-line bg-card p-2">
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[10px] font-semibold text-brand-dark">
                            {"Analisis kesesuaian lahan untuk alokasi optimal permukiman…"}
                          </p>
                          <p className="text-[8px] text-muted">
                            {"Diperbarui 12 Juli 2026"}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-md bg-secondary px-1.5 py-0.5 text-[8px] font-semibold text-muted-fg">
                          {"Skripsi"}
                        </span>
                        <Ikon nama="trash2" className="size-3 shrink-0 text-muted" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-5xl pb-16 pt-16 md:pb-24 md:pt-24">
          <dl className="mr-muncul grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            <div className="text-center md:border-l md:border-line-kuat md:first:border-l-0">
              <dt className="text-[2.25rem] font-semibold leading-none text-brand-dark md:text-[3rem]">
                {"250jt+"}
              </dt>
              <dd className="mt-3 text-sm text-muted-fg">
                {"Referensi jurnal terkumpul"}
              </dd>
            </div>
            <div className="text-center md:border-l md:border-line-kuat md:first:border-l-0">
              <dt className="text-[2.25rem] font-semibold leading-none text-brand-dark md:text-[3rem]">
                {"72.557+"}
              </dt>
              <dd className="mt-3 text-sm text-muted-fg">
                {"Penelitian telah dibuat"}
              </dd>
            </div>
            <div className="text-center md:border-l md:border-line-kuat md:first:border-l-0">
              <dt className="text-[2.25rem] font-semibold leading-none text-brand-dark md:text-[3rem]">
                {"4 jt+"}
              </dt>
              <dd className="mt-3 text-sm text-muted-fg">
                {"Akses artikel Sinta"}
              </dd>
            </div>
            <div className="text-center md:border-l md:border-line-kuat md:first:border-l-0">
              <dt className="text-[2.25rem] font-semibold leading-none text-brand-dark md:text-[3rem]">
                {"30 jt+"}
              </dt>
              <dd className="mt-3 text-sm text-muted-fg">
                {"Akses artikel Scopus"}
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="mr-seksi" aria-labelledby="testimoni-judul">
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
      <section className="mr-seksi bg-card">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mr-muncul mx-auto max-w-3xl text-center">
            <p className="mr-eyebrow">
              {"Cara kerja"}
            </p>
            <h2 className="mr-h2 mt-3">
              {"Tiga langkah, tanpa ribet."}
            </h2>
            <p className="mr-lead mt-5">
              {"Kamu fokus pada ide. Sistem yang mengurus prompt, referensi, dan format."}
            </p>
          </div>
          <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-14">
            <div className="mr-muncul border-t border-line-kuat pt-6">
              <span className="text-sm font-semibold text-brand-blue">
                {"01"}
              </span>
              <h3 className="mt-3 text-[1.625rem] font-semibold leading-tight text-brand-dark">
                {"Isi data sederhana"}
              </h3>
              <p className="mt-3 text-[1.0625rem] leading-snug text-muted-fg">
                {"Cukup tulis topik dan pilih metode. Tidak perlu paham prompt engineering."}
              </p>
            </div>
            <div className="mr-muncul border-t border-line-kuat pt-6">
              <span className="text-sm font-semibold text-brand-blue">
                {"02"}
              </span>
              <h3 className="mt-3 text-[1.625rem] font-semibold leading-tight text-brand-dark">
                {"AI menyusun di balik layar"}
              </h3>
              <p className="mt-3 text-[1.0625rem] leading-snug text-muted-fg">
                {"Sistem memilih prompt yang tepat, menarik referensi, dan menerapkan format kampusmu."}
              </p>
            </div>
            <div className="mr-muncul border-t border-line-kuat pt-6">
              <span className="text-sm font-semibold text-brand-blue">
                {"03"}
              </span>
              <h3 className="mt-3 text-[1.625rem] font-semibold leading-tight text-brand-dark">
                {"Tinjau, edit, ekspor"}
              </h3>
              <p className="mt-3 text-[1.0625rem] leading-snug text-muted-fg">
                {"Terima, edit, atau buat ulang setiap blok. Lalu ekspor ke Word siap submit."}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="mr-seksi">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mr-muncul mx-auto max-w-3xl text-center">
            <p className="mr-eyebrow">
              {"Fitur"}
            </p>
            <h2 className="mr-h2 mt-3">
              {"Semua yang kamu butuhkan untuk menulis ilmiah."}
            </h2>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-6 lg:gap-5">
            <article className="mr-muncul flex flex-col justify-between rounded-[28px] bg-card p-8 md:p-10 min-h-[22rem] sm:col-span-2 lg:col-span-3 lg:min-h-[26rem]">
              <div className="">
                <p className="mr-eyebrow mb-2 !text-[0.8125rem]">
                  {"Populer"}
                </p>
                <h3 className="font-semibold leading-tight text-brand-dark mr-h3">
                  {"Buat Jurnal Scopus"}
                </h3>
                <p className="mt-3 max-w-md text-[1.0625rem] leading-snug text-muted-fg">
                  {"Draf artikel IMRAD berstandar jurnal Scopus (Q1–Q4), Bahasa Inggris, dengan data lapangan/internet nyata."}
                </p>
                <Link className="mr-tautan mt-5" href="/fitur">
                  {"Pelajari lebih lanjut "}
                  <Ikon nama="chevron-right" className="mr-panah size-4" />
                </Link>
              </div>
              <Ikon nama="award" className="shrink-0 text-brand-blue mt-10 size-16" />
            </article>
            <article className="mr-muncul flex flex-col justify-between rounded-[28px] bg-card p-8 md:p-10 min-h-[22rem] sm:col-span-2 lg:col-span-3 lg:min-h-[26rem]">
              <div className="">
                <p className="mr-eyebrow mb-2 !text-[0.8125rem]">
                  {"Populer"}
                </p>
                <h3 className="font-semibold leading-tight text-brand-dark mr-h3">
                  {"Studio Skripsi"}
                </h3>
                <p className="mt-3 max-w-md text-[1.0625rem] leading-snug text-muted-fg">
                  {"Tulis skripsi, tesis, & disertasi bab per bab. Setiap sub-bab terurut, konsisten, dan diekspor ke Word siap submit."}
                </p>
                <Link className="mr-tautan mt-5" href="/fitur">
                  {"Pelajari lebih lanjut "}
                  <Ikon nama="chevron-right" className="mr-panah size-4" />
                </Link>
              </div>
              <Ikon nama="file-text" className="shrink-0 text-brand-blue mt-10 size-16" />
            </article>
            <article className="mr-muncul flex flex-col justify-between rounded-[28px] bg-card p-8 md:p-10 min-h-[17rem] lg:col-span-2">
              <div className="">
                <p className="mr-eyebrow mb-2 !text-[0.8125rem]">
                  {"Populer"}
                </p>
                <h3 className="font-semibold text-brand-dark text-[1.5rem]">
                  {"Parafrase Otomatis"}
                </h3>
                <p className="mt-3 max-w-md text-[1.0625rem] leading-snug text-muted-fg">
                  {"Parafrase berstruktur agar aman dari kemiripan, tetap menjaga sitasi & makna — terbaca seperti tulisan manusia."}
                </p>
              </div>
              <Ikon nama="quote" className="shrink-0 text-brand-blue mt-8 size-11" />
            </article>
            <article className="mr-muncul flex flex-col justify-between rounded-[28px] bg-card p-8 md:p-10 min-h-[17rem] lg:col-span-2">
              <div className="">
                <p className="mb-2 h-5" aria-hidden="true">
                </p>
                <h3 className="font-semibold text-brand-dark text-[1.5rem]">
                  {"Referensi Jurnal + Verifikasi Sitasi"}
                </h3>
                <p className="mt-3 max-w-md text-[1.0625rem] leading-snug text-muted-fg">
                  {"Referensi jurnal yang valid, otomatis. Klik sitasi di teks untuk melihat bukti kutipannya."}
                </p>
              </div>
              <Ikon nama="library" className="shrink-0 text-brand-blue mt-8 size-11" />
            </article>
            <article className="mr-muncul flex flex-col justify-between rounded-[28px] bg-card p-8 md:p-10 min-h-[17rem] lg:col-span-2">
              <div className="">
                <p className="mb-2 h-5" aria-hidden="true">
                </p>
                <h3 className="font-semibold text-brand-dark text-[1.5rem]">
                  {"Lab Revisi"}
                </h3>
                <p className="mt-3 max-w-md text-[1.0625rem] leading-snug text-muted-fg">
                  {"Revisi isi atau format tiap sub-bab lewat instruksi chat; file Word langsung ter-update & bisa diunduh."}
                </p>
              </div>
              <Ikon nama="flask-conical" className="shrink-0 text-brand-blue mt-8 size-11" />
            </article>
            <article className="mr-muncul flex flex-col justify-between rounded-[28px] bg-card p-8 md:p-10 min-h-[17rem] lg:col-span-2">
              <div className="">
                <h3 className="font-semibold text-brand-dark text-[1.5rem]">
                  {"Generate PPT Sidang"}
                </h3>
                <p className="mt-3 max-w-md text-[1.0625rem] leading-snug text-muted-fg">
                  {"PPT sidang berdesain otomatis: identitas, diagram kerangka berpikir, tabel, dan speaker notes."}
                </p>
              </div>
              <Ikon nama="presentation" className="shrink-0 text-brand-blue mt-8 size-11" />
            </article>
            <article className="mr-muncul flex flex-col justify-between rounded-[28px] bg-card p-8 md:p-10 min-h-[17rem] lg:col-span-2">
              <div className="">
                <h3 className="font-semibold text-brand-dark text-[1.5rem]">
                  {"Brainstorming Judul"}
                </h3>
                <p className="mt-3 max-w-md text-[1.0625rem] leading-snug text-muted-fg">
                  {"Dapatkan 5 judul penelitian relevan lengkap dengan alasan dan metode yang cocok, hanya dari satu topik."}
                </p>
              </div>
              <Ikon nama="sparkles" className="shrink-0 text-brand-blue mt-8 size-11" />
            </article>
            <article className="mr-muncul flex flex-col justify-between rounded-[28px] bg-card p-8 md:p-10 min-h-[17rem] lg:col-span-2">
              <div className="">
                <h3 className="font-semibold text-brand-dark text-[1.5rem]">
                  {"Siap Submit ke Jurnal Tujuan"}
                </h3>
                <p className="mt-3 max-w-md text-[1.0625rem] leading-snug text-muted-fg">
                  {"Cari jurnal Sinta tujuanmu langsung dari nama atau bidangnya, lalu unggah template jurnalnya — format Word mengikuti template itu."}
                </p>
              </div>
              <Ikon nama="book-open" className="shrink-0 text-brand-blue mt-8 size-11" />
            </article>
            <article className="mr-muncul flex flex-col justify-between rounded-[28px] bg-card p-8 md:p-10 min-h-0 gap-8 sm:col-span-2 lg:col-span-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h3 className="font-semibold text-brand-dark text-[1.5rem]">
                  {"Bimbingan Mentor"}
                </h3>
                <p className="mt-3 max-w-md text-[1.0625rem] leading-snug text-muted-fg">
                  {"Konsultasi 1-on-1 dengan dosen & mentor terverifikasi melalui Google Meet."}
                </p>
              </div>
              <Ikon nama="users" className="shrink-0 text-brand-blue size-14" />
            </article>
          </div>
        </div>
      </section>
      <section className="mr-seksi bg-card">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="grid gap-12 md:grid-cols-3 md:gap-14">
            <div className="mr-muncul">
              <Ikon nama="graduation-cap" className="size-9 text-brand-blue" />
              <h3 className="mt-5 text-[1.375rem] font-semibold leading-tight text-brand-dark">
                {"Mahasiswa & peneliti"}
              </h3>
              <p className="mt-3 text-[1.0625rem] leading-snug text-muted-fg">
                {"Dari skripsi S1, tesis S2, disertasi S3, artikel Sinta, hingga jurnal Scopus."}
              </p>
            </div>
            <div className="mr-muncul">
              <Ikon nama="shield-check" className="size-9 text-brand-blue" />
              <h3 className="mt-5 text-[1.375rem] font-semibold leading-tight text-brand-dark">
                {"Kredibel & bisa diverifikasi"}
              </h3>
              <p className="mt-3 text-[1.0625rem] leading-snug text-muted-fg">
                {"Referensi resmi yang valid + verifikasi sitasi (klik untuk lihat bukti), data terenkripsi, sesuai UU PDP."}
              </p>
            </div>
            <div className="mr-muncul">
              <Ikon nama="book-open" className="size-9 text-brand-blue" />
              <h3 className="mt-5 text-[1.375rem] font-semibold leading-tight text-brand-dark">
                {"Konsisten antar bab"}
              </h3>
              <p className="mt-3 text-[1.0625rem] leading-snug text-muted-fg">
                {"AI membaca konteks bab sebelumnya, jadi alur penelitianmu nyambung dari awal sampai akhir."}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="mr-seksi">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="mr-muncul mx-auto max-w-3xl text-center">
            <p className="mr-eyebrow">
              {"Dari pendiri"}
            </p>
            <h2 className="mr-h2 mt-3">
              {"Visi di balik Mantra Riset."}
            </h2>
            <p className="mr-lead mt-5">
              {"Dibangun oleh anak muda, demi kemajuan riset bangsa."}
            </p>
          </div>
          <div className="mt-14 grid gap-5 md:mt-20 md:grid-cols-2">
            <figure className="mr-muncul flex flex-col overflow-hidden rounded-[28px] bg-card sm:flex-row">
              <div className="relative aspect-square w-full shrink-0 bg-surface sm:aspect-auto sm:h-auto sm:w-48">
                <img alt="Taufik Rahman, S.Pd." className="object-cover object-top" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/_next/image?url=%2Ffounders%2Ftaufik.png&w=3840&q=75" />
              </div>
              <figcaption className="flex flex-1 flex-col justify-center p-7 sm:p-8">
                <p className="text-[1.0625rem] leading-snug text-muted-fg">
                  {"“"}
                  {"Kami percaya setiap peneliti berhak memiliki alat yang memudahkan prosesnya."}
                  {"”"}
                </p>
                <div className="mt-6">
                  <div className="font-semibold text-brand-dark">
                    {"Taufik Rahman, S.Pd."}
                  </div>
                  <div className="text-sm text-brand-blue">
                    {"Founder Mantra Riset"}
                  </div>
                </div>
              </figcaption>
            </figure>
            <figure className="mr-muncul flex flex-col overflow-hidden rounded-[28px] bg-card sm:flex-row">
              <div className="relative aspect-square w-full shrink-0 bg-surface sm:aspect-auto sm:h-auto sm:w-48">
                <img alt="Bihar Izzatillah" className="object-cover object-top" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/_next/image?url=%2Ffounders%2Fbihar.png&w=3840&q=75" />
              </div>
              <figcaption className="flex flex-1 flex-col justify-center p-7 sm:p-8">
                <p className="text-[1.375rem] font-semibold leading-tight text-brand-dark">
                  {"Think deeper. Build better."}
                </p>
                <p className="text-[1.0625rem] leading-snug text-muted-fg mt-3">
                  {"“"}
                  {"Karena di balik setiap penemuan besar, selalu ada proses riset yang luar biasa."}
                  {"”"}
                </p>
                <div className="mt-6">
                  <div className="font-semibold text-brand-dark">
                    {"Bihar Izzatillah"}
                  </div>
                  <div className="text-sm text-brand-blue">
                    {"Co-Founder Mantra Riset"}
                  </div>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="mr-seksi bg-card" id="harga">
        <div className="mr-muncul mx-auto mb-14 max-w-3xl px-4 text-center md:mb-20">
          <p className="mr-eyebrow">
            {"Harga"}
          </p>
          <h2 className="mr-h2 mt-3">
            {"Mulai gratis, upgrade saat butuh."}
          </h2>
          <p className="mr-lead mt-5">
            {"Tanpa auto-charge. Kamu yang pegang kendali penuh."}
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
      <section className="mr-seksi">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="mr-muncul text-center">
            <p className="mr-eyebrow">
              {"FAQ"}
            </p>
            <h2 className="mr-h2 mt-3">
              {"Pertanyaan yang sering diajukan."}
            </h2>
          </div>
          <AkordeonRiset className="mt-12 border-t border-line md:mt-16" items={FAQ_A} />
        </div>
      </section>
      <section className="py-14 md:py-20" id="download">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-card bg-gradient-to-br from-brand-blue via-indigo-500 to-violet-600 px-6 py-12 text-center text-white shadow-lg md:px-10 md:py-16">
            <span aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 size-56 rounded-full bg-white/10">
            </span>
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-20 -right-10 size-64 rounded-full bg-white/10">
            </span>
            <div className="relative">
              <img src="/pwa/ikon-192.png" alt="" className="mx-auto size-16 rounded-2xl shadow-lg ring-4 ring-white/25 md:size-20" />
              <h2 className="mt-5 text-2xl font-heading text-white sm:text-3xl md:text-4xl">
                {"Download aplikasi Mantra Riset"}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-white/85">
                {"Buka dari layar utama HP atau komputermu seperti aplikasi biasa. Kabar chat, bab yang selesai ditulis, dan pembayaran langsung masuk sebagai notifikasi. Gratis, tanpa Play Store, akun tetap satu."}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
                <button type="button" aria-label="Download untuk Komputer" className="inline-flex items-center border border-white/15 bg-[#0b0b0f] text-left text-white shadow-md transition hover:bg-black hover:shadow-lg active:scale-[0.98] dark:border-white/25 min-w-[11.75rem] gap-3 rounded-xl px-4 py-2.5">
                  <Ikon nama="laptop" className="shrink-0 size-7" />
                  <span className="leading-none">
                    <span className="block font-medium text-white/80 text-[11px]">
                      {"Download untuk"}
                    </span>
                    <span className="mt-0.5 block whitespace-nowrap font-semibold tracking-tight text-lg">
                      {"Komputer"}
                    </span>
                  </span>
                </button>
                <button type="button" aria-label="Download untuk Android" className="inline-flex items-center border border-white/15 bg-[#0b0b0f] text-left text-white shadow-md transition hover:bg-black hover:shadow-lg active:scale-[0.98] dark:border-white/25 min-w-[11.75rem] gap-3 rounded-xl px-4 py-2.5">
                  <Ikon nama="smartphone" className="shrink-0 size-7" />
                  <span className="leading-none">
                    <span className="block font-medium text-white/80 text-[11px]">
                      {"Download untuk"}
                    </span>
                    <span className="mt-0.5 block whitespace-nowrap font-semibold tracking-tight text-lg">
                      {"Android"}
                    </span>
                  </span>
                </button>
                <button type="button" aria-label="Download untuk iPhone & iPad" className="inline-flex items-center border border-white/15 bg-[#0b0b0f] text-left text-white shadow-md transition hover:bg-black hover:shadow-lg active:scale-[0.98] dark:border-white/25 min-w-[11.75rem] gap-3 rounded-xl px-4 py-2.5">
                  <Ikon nama="tablet-smartphone" className="shrink-0 size-7" />
                  <span className="leading-none">
                    <span className="block font-medium text-white/80 text-[11px]">
                      {"Download untuk"}
                    </span>
                    <span className="mt-0.5 block whitespace-nowrap font-semibold tracking-tight text-lg">
                      {"iPhone & iPad"}
                    </span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="pb-16 md:pb-28">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mr-muncul overflow-hidden rounded-[32px] bg-ink px-6 py-16 text-center md:px-8 md:py-24">
            <h2 className="mr-h2 mx-auto max-w-2xl text-white">
              {"Siap mempercepat risetmu?"}
            </h2>
            <p className="mr-lead mx-auto mt-5 max-w-xl !text-white/70">
              {"Bergabung dengan mahasiswa & peneliti yang menulis lebih cepat dan percaya diri bersama Mantra Riset."}
            </p>
            <Link className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 bg-brand-blue text-white hover:bg-brand-blue/90 h-12 px-7 text-base mt-9" href="/register">
              {"Daftar Gratis Sekarang"}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
