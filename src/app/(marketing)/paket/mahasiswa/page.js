import Link from 'next/link';
import Ikon from '@/components/Ikon';
import { BTN, BTN_OUT } from '@/lib/kelas';
import PaketAksi from '@/components/PaketAksi';

export const metadata = { title: 'Paket Mahasiswa — Mantra Riset' };

const DAPAT = [
  { judul: '110 kredit (100 + 10 bonus)', desc: '≈ 4 skripsi lengkap Bab 1–5 (1 skripsi = 27 kredit).' },
  { judul: 'Aman Plagiasi & Deteksi AI', desc: 'Parafrase & gaya tulisan alami agar hasil aman dari cek plagiarisme dan deteksi AI.' },
  { judul: 'Olah Data', desc: 'Transkripsi audio/video, analisis kualitatif (koding & tema), analisis dokumen, SPSS & SmartPLS.' },
  { judul: 'Skripsi lengkap Bab 1–5' },
  { judul: 'Unduh Word & Generate PPT' },
  { judul: 'Parafrase Bab 1–5' },
  { judul: 'Sitasi otomatis' },
  { judul: 'Lab Revisi' },
  { judul: 'Generate pertanyaan sidang' },
  { judul: 'Simulasi Sidang dengan AI', desc: 'Latihan sidang bersama penguji AI bersuara, lengkap dengan rapor penilaian.' },
  { judul: 'Cek Turnitin (plagiarisme)' },
  { judul: 'Grup WA konsultasi selamanya', desc: 'Akses grup WhatsApp untuk bertanya kapan pun — tanpa batas waktu.' },
  { judul: 'Mantra Word + jatah AI harian', desc: 'Editor ala Microsoft Word; asisten AI (Parafrase, Tinjau, Bukti Kutipan) gratis tiap hari sampai jatahnya habis' },
];

const DURASI = [
  { judul: '3 Bulan', harga: 'Rp\u00a0299.000', perbulan: 'Rp\u00a099.667', sisa: ' · 105 hari', kredit: '365', skripsi: '13' },
  { judul: 'Semester (6 bln)', harga: 'Rp\u00a0599.000', perbulan: 'Rp\u00a099.833', sisa: ' · 195 hari', kredit: '750', skripsi: '27' },
  { judul: 'Tahunan', harga: 'Rp\u00a0999.000', perbulan: 'Rp\u00a083.250', sisa: ' · 380 hari', kredit: '1.500', skripsi: '55' },
];

const TESTIMONI = [
  { nama: 'Setia', src: '/testimoni/setia-sempro-sukses.webp', w: 720, h: 1075, eager: true, judul: 'Seminar proposal sukses, hasil maksimal', inisial: 'S', user: 'Setia', peran: 'Grup pengguna Mantra Riset', alt: 'Tangkapan layar pesan grup: foto seusai seminar proposal sambil memegang map merah bersama dua dosen yang wajahnya disamarkan, disertai pesan bahwa sempronya sukses dengan hasil maksimal dan ucapan terima kasih kepada Mantra Riset serta admin yang cepat merespons.' },
  { nama: 'Edrd', src: '/testimoni/edrd-ijazah-turun.webp', w: 720, h: 1266, eager: false, judul: 'Skripsi 3 tahun mandek akhirnya selesai', inisial: 'E', user: 'Edrd', peran: 'Grup pengguna Mantra Riset', alt: 'Tangkapan layar pesan grup: Edrd menulis skripsinya yang tiga tahun mandek akhirnya selesai, dan ijazahnya bisa turun setelah revisi diterima.' },
  { nama: 'Lolita', src: '/testimoni/lolita-lulus-mpd.webp', w: 720, h: 1315, eager: false, judul: 'Dinyatakan lulus — M.Pd', inisial: 'L', user: 'Lolita', peran: 'Magister Pendidikan', alt: 'Tangkapan layar pesan grup: foto wisuda dengan selempang M.Pd, disertai pesan bahwa ia sudah dinyatakan lulus dan berpesan AI hanya sebagai jembatan.' },
  { nama: 'Arista', src: '/testimoni/arista-sempro-acc.webp', w: 720, h: 1239, eager: false, judul: 'Seminar proposal di-ACC', inisial: 'A', user: 'Arista', peran: 'Grup pengguna Mantra Riset', alt: 'Tangkapan layar pesan grup: Arista mengabarkan seminar proposalnya di-ACC dan dipersilakan lanjut.' },
  { nama: 'Nursalam', src: '/testimoni/nursalam-sidang-hasil.webp', w: 720, h: 1306, eager: false, judul: 'Selesai sidang hasil', inisial: 'N', user: 'Nursalam', peran: 'Ujian tesis, Pascasarjana', alt: 'Tangkapan layar pesan grup: foto meja sidang, disertai pesan bahwa ia sudah selesai sidang hasil dan berpamitan dari grup.' },
  { nama: 'Fikri', src: '/testimoni/fikri-lulus-sidang.webp', w: 720, h: 1262, eager: false, judul: 'Lulus sidang skripsi', inisial: 'F', user: 'Fikri', peran: 'Ilmu Keperawatan', alt: 'Tangkapan layar pesan grup: foto seusai sidang skripsi di depan layar presentasi, disertai ucapan terima kasih.' },
  { nama: 'Anggota grup', src: '/testimoni/jurnal-tahap-copyediting.webp', w: 720, h: 1600, eager: false, judul: 'Artikel jurnal sampai tahap copyediting', inisial: 'A', user: 'Anggota grup', peran: 'Proses submit di OJS', alt: 'Tangkapan layar pesan grup: tangkapan dasbor OJS yang menunjukkan naskah sudah melewati review dan masuk tahap copyediting.' },
  { nama: 'Monika', src: '/testimoni/monika-selesai-sidang.webp', w: 589, h: 1280, eager: false, judul: 'Selesai sidang, tinggal menuju wisuda', inisial: 'M', user: 'Monika', peran: 'Grup pengguna Mantra Riset', alt: 'Tangkapan layar pesan grup: Monika berpamitan dari grup karena sudah menyelesaikan sidang dan sebentar lagi wisuda, disertai ucapan terima kasih kepada Mantra Riset.' },
  { nama: 'Dewi', src: '/testimoni/dewi-turnitin-8-persen.webp', w: 720, h: 1565, eager: false, judul: 'Similarity Turnitin 8%', inisial: 'D', user: 'Dewi', peran: 'Laporan Turnitin dibagikan di grup', alt: 'Tangkapan layar pesan grup: laporan Turnitin dengan similarity index 8 persen — 6 persen sumber internet, 5 persen publikasi, 2 persen makalah mahasiswa — beserta daftar sumber kecocokannya yang semuanya di bawah 1 persen.' },
  { nama: 'Anggota grup', src: '/testimoni/yudisium-dibimbing-sejak-awal.webp', w: 589, h: 1280, eager: false, judul: 'Selesai, sudah mendaftar yudisium', inisial: 'A', user: 'Anggota grup', peran: 'Pengguna sejak awal peluncuran', alt: 'Tangkapan layar pesan grup: seorang pengguna berterima kasih karena dibimbing sejak awal peluncuran, menyebut permintaannya soal olah data SmartPLS akhirnya ditambahkan, dan mengabarkan kini sudah selesai serta mendaftar yudisium.' },
  { nama: 'Erwin', src: '/testimoni/erwin-penyusun-kuesioner.webp', w: 720, h: 1565, eager: false, judul: 'Kuesioner penelitian tersusun otomatis', inisial: 'E', user: 'Erwin', peran: 'Tanggapan atas fitur penyusun soal kuesioner', alt: 'Tangkapan layar pesan grup: Erwin menanggapi fitur penyusun soal kuesioner otomatis, menyebut penyusunan instrumen penelitian jadi lebih cepat dan terarah tanpa perlu menyusun kuesioner dari awal.' },
];

export default function Page() {
  return (
    <div className="py-10 sm:py-14">
      <PaketAksi />
      <div className="mx-auto w-full max-w-xl px-4">
        <Link className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline" href="/paket">
          <Ikon nama="arrow-left" className="size-4" />
          {" Semua paket"}
        </Link>
        <div className="flex items-center gap-3 rounded-card bg-gradient-to-br from-brand-blue/15 to-brand-blue/5 px-5 py-4">
          <span className="flex size-12 items-center justify-center rounded-xl bg-brand-blue/15 text-brand-blue">
            <Ikon nama="graduation-cap" className="size-6" />
          </span>
          <div>
            <img src="/logo-mantra.svg" alt="Mantra Riset" className="mb-1 h-4 w-auto opacity-80" />
            <p className="inline-block rounded px-1.5 py-0.5 text-xs font-bold uppercase tracking-widest bg-brand-blue/10 text-brand-blue">
              {"MAHASISWA"}
            </p>
          </div>
        </div>
        <h1 className="mt-5 font-heading text-2xl font-bold text-brand-dark">
          {"Paket Mahasiswa"}
        </h1>
        <p className="mt-1 text-sm font-semibold text-muted-fg">
          {"Skripsi"}
        </p>
        <div className="mt-4 rounded-card border border-brand-blue/30 bg-brand-blue/5 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-heading text-4xl font-bold leading-tight text-brand-dark sm:text-5xl">
                {"Rp\u00a0109.000"}
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-y-2 border-t border-brand-blue/20 pt-3 text-xs text-muted-fg">
            <span className="px-1">
              {"per bulan"}
            </span>
            <span aria-hidden="true" className="hidden h-4 w-px bg-brand-blue/20 sm:block"></span>
            <span className="px-1">
              {"Masa aktif "}
              <b className="text-brand-dark">{45} hari</b>
            </span>
          </div>
          <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-muted-fg">
            <Ikon nama="shopping-bag" className="size-3.5" />
            {" 10.000+ terjual"}
          </span>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted-fg">
          {"Semua yang kamu butuhkan untuk menuntaskan skripsi S1 dari nol sampai siap sidang: susun Bab 1–5 dengan referensi jurnal nyata, parafrase aman, cek plagiasi, hingga PPT sidang — semua dalam satu tempat."}
        </p>
        <div className="mt-6 rounded-card border border-line bg-card p-5">
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-muted">
            {"Yang kamu dapat"}
          </p>
          <ul className="space-y-2.5">
            {DAPAT.map((f, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                  <Ikon nama="check" className="size-3.5" />
                </span>
                <div>
                  <span className="text-sm font-semibold text-brand-dark">
                    {f.judul}
                  </span>
                  {f.desc ? (
                    <p className="text-xs text-muted-fg">
                      {f.desc}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-muted">
                <Ikon nama="lock" className="size-3" />
              </span>
              <div>
                <span className="text-sm font-semibold text-muted-fg line-through">
                  {"Tesis, Disertasi & Artikel Jurnal"}
                </span>
                <p className="text-xs text-muted-fg">
                  {"SINTA/Scopus — tersedia di paket Profesor"}
                </p>
              </div>
            </li>
          </ul>
        </div>
        <p className="mt-6 text-center text-xs text-muted-fg">
          {"Bayar langsung tanpa daftar — aktif otomatis setelah lunas."}
        </p>
        <div id="pilih-durasi" className="mt-5 scroll-mt-24">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">
            {"Hemat dengan durasi lebih panjang"}
          </p>
          <div className="space-y-2">
            {DURASI.map((d, i) => (
              <div key={i} className="flex items-center justify-between gap-3 rounded-card border border-line bg-card p-3">
                <div>
                  <p className="text-sm font-semibold text-brand-dark">
                    {d.judul}
                  </p>
                  <p className="text-xs text-muted-fg">
                    <span className="font-semibold text-brand-dark">{d.harga}</span>
                    {' · ≈ '}
                    {d.perbulan}
                    {'/bln'}
                    {d.sisa}
                  </p>
                  <p className="text-xs text-muted-fg">
                    {d.kredit}
                    {' kredit ≈ '}
                    {d.skripsi}
                    {' skripsi lengkap Bab 1–5'}
                  </p>
                </div>
                <div className="shrink-0">
                  <button className={`${BTN_OUT} py-2 h-9 px-4 text-xs`}>
                    {"Pilih"}
                    {' '}
                    <Ikon nama="arrow-right" className="size-4" />
                  </button>
                </div>
              </div>
            ))}
            <p className="px-1 text-[11px] leading-snug text-muted-fg">
              {"Jumlah skripsi dihitung "}
              {"bila kreditnya hanya dipakai menulis bab — parafrase, cek plagiasi, PPT & simulasi sidang memakai kredit yang sama"}
              {"."}
            </p>
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-muted-fg">
          {"Butuh coba dulu? "}
          <Link className="font-semibold text-brand-blue" href="/dashboard/member">
            {"Mulai gratis"}
          </Link>
          {" ·"}
          {' '}
          {"Butuh Tesis/Disertasi/Artikel? "}
          <Link className="font-semibold text-brand-blue" href="/paket/profesor">
            {"Paket Profesor"}
          </Link>
        </p>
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
            <div className="-my-4 flex gap-5 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory scroll-px-4 max-md:-mx-4 max-md:px-4 sm:max-md:-mx-6 sm:max-md:scroll-px-6 sm:max-md:px-6 md:-mx-3 md:overflow-hidden md:px-3" style={{ '--geser': 'calc(-0 * (100% + 1.25rem))' }}>
              {TESTIMONI.map((t, i) => (
                <article key={i} aria-roledescription="slide" aria-label={`${i + 1} dari 11: ${t.nama}`} className="flex w-[80%] shrink-0 snap-start flex-col rounded-2xl border border-blue-100/70 bg-card p-3 text-brand-dark sm:w-[46%] shadow-[0_6px_22px_-10px_rgba(96,165,250,0.35)] dark:border-line dark:shadow-[0_6px_22px_-10px_rgba(96,165,250,0.18)] md:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_2.5rem)/3)] md:[transform:translateX(var(--geser))] md:transition-transform md:duration-500 md:ease-out motion-reduce:transition-none">
                  <button type="button" aria-label={`Perbesar tangkapan layar testimoni ${t.nama}`} className="group relative block h-[340px] w-full overflow-hidden rounded-xl bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai md:h-[380px]">
                    <img src={t.src} alt={t.alt} width={t.w} height={t.h} loading={t.eager ? 'eager' : 'lazy'} decoding="async" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-3 pb-3 pt-14 text-xs font-semibold text-white">
                      <Ikon nama="maximize2" className="size-3.5" />
                      {" Ketuk untuk baca utuh"}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col px-2 pb-1.5 pt-4">
                    <p className="font-heading text-base leading-snug md:text-[17px]">
                      {t.judul}
                    </p>
                    <div className="mt-auto flex items-center gap-3 pt-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-sm font-bold text-brand-blue" aria-hidden="true">
                        {t.inisial}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {t.user}
                        </p>
                        <p className="truncate text-xs text-muted-fg">
                          {t.peran}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-7 hidden justify-center gap-1.5 md:flex">
              {Array.from({ length: 9 }).map((_, i) => (
                <button key={i} type="button" aria-label={`Ke posisi ${i + 1} dari 9`} aria-current={i === 0 ? 'true' : 'false'} className={i === 0 ? 'h-1.5 rounded-full transition-all w-6 bg-ai' : 'h-1.5 rounded-full transition-all w-1.5 bg-line-kuat hover:bg-muted-fg'}></button>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className="sticky bottom-0 z-30 mt-6 border-t-2 border-line bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="mx-auto flex w-full max-w-xl items-stretch gap-2 px-4 py-3">
          <Link href="/wa-admin?teks=Halo%2C%20saya%20mau%20tanya%20tentang%20Paket%20Mahasiswa%20Mantra%20Riset." target="_blank" rel="noopener noreferrer" aria-label="Tanya via WhatsApp" className="flex w-12 shrink-0 items-center justify-center rounded-lg border border-success text-success transition-colors hover:bg-success/10">
            <Ikon nama="message-circle" className="size-5" />
          </Link>
          <div className="min-w-0 flex-1">
            <button className={`${BTN} h-11 px-5 py-2 w-full`}>
              {"Beli Sekarang · Rp\u00a0109.000"}
              {' '}
              <Ikon nama="arrow-right" className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
