import Link from 'next/link';
import Ikon from '@/components/Ikon';
import InteraksiPublik from '@/components/InteraksiPublik';
import { BTN, BTN_OUT } from '@/lib/kelas.js';
import PaketAksi from '@/components/PaketAksi';

export const metadata = { title: 'Paket Profesor — Mantra Riset' };

const NB = '\u00a0';

/* "Yang kamu dapat" — 160 kredit dst. */
const FITUR = [
  { judul: '160 kredit (150 + 10 bonus)', ket: '≈ 5 skripsi lengkap Bab 1–5.' },
  { judul: 'Aman Plagiasi & Deteksi AI', ket: 'Parafrase & gaya tulisan alami agar hasil aman dari cek plagiarisme dan deteksi AI.' },
  { judul: 'Olah Data', ket: 'Transkripsi audio/video, analisis kualitatif (koding & tema), analisis dokumen, SPSS & SmartPLS.' },
  { judul: 'Skripsi (S1) + semua fitur Mahasiswa', ket: 'Skripsi lengkap Bab 1–5, PPT, parafrase, Lab Revisi, dan simulasi sidang' },
  { judul: 'Tesis (S2) & Disertasi (S3)', ket: 'Buat tesis & disertasi lengkap dengan kedalaman analisis lebih tinggi' },
  { judul: 'Cek kecocokan referensi', ket: 'Verifikasi tiap kutipan cocok ≥65% dengan isi artikel asli (full-text Open Access) + nomor halaman' },
  { judul: 'Cari & ubah referensi otomatis', ket: 'Bila kutipan kurang cocok, sistem carikan referensi termirip & ganti sekali klik' },
  { judul: 'Ubah skripsi → artikel', ket: 'Konversi otomatis skripsi menjadi draf artikel ilmiah' },
  { judul: 'Artikel Scopus', ket: 'Draf artikel berstandar jurnal Scopus Q1–Q4' },
  { judul: 'Artikel SINTA', ket: 'Draf artikel untuk jurnal terakreditasi SINTA' },
  { judul: 'Cek Turnitin (plagiarisme)' },
];

/* Durasi lebih panjang. */
const DURASI = [
  { nama: '3 Bulan', harga: '450.000', perBulan: '150.000', hari: '105', kredit: '525', jml: '19' },
  { nama: 'Semester (6 bln)', harga: '900.000', perBulan: '150.000', hari: '195', kredit: '1.100', jml: '40' },
  { nama: 'Tahunan', harga: '1.800.000', perBulan: '150.000', hari: '380', kredit: '3.500', jml: '129' },
];

/* Korsel testimoni (11 slide). */
const TESTIMONI = [
  {
    label: '1 dari 11: Setia',
    judul: 'Seminar proposal sukses, hasil maksimal',
    inisial: 'S',
    nama: 'Setia',
    sub: 'Grup pengguna Mantra Riset',
    img: '/testimoni/setia-sempro-sukses.webp',
    alt: 'Tangkapan layar pesan grup: foto seusai seminar proposal sambil memegang map merah bersama dua dosen yang wajahnya disamarkan, disertai pesan bahwa sempronya sukses dengan hasil maksimal dan ucapan terima kasih kepada Mantra Riset serta admin yang cepat merespons.',
    w: 720,
    h: 1075,
  },
  {
    label: '2 dari 11: Edrd',
    judul: 'Skripsi 3 tahun mandek akhirnya selesai',
    inisial: 'E',
    nama: 'Edrd',
    sub: 'Grup pengguna Mantra Riset',
    img: '/testimoni/edrd-ijazah-turun.webp',
    alt: 'Tangkapan layar pesan grup: Edrd menulis skripsinya yang tiga tahun mandek akhirnya selesai, dan ijazahnya bisa turun setelah revisi diterima.',
    w: 720,
    h: 1266,
  },
  {
    label: '3 dari 11: Lolita',
    judul: 'Dinyatakan lulus — M.Pd',
    inisial: 'L',
    nama: 'Lolita',
    sub: 'Magister Pendidikan',
    img: '/testimoni/lolita-lulus-mpd.webp',
    alt: 'Tangkapan layar pesan grup: foto wisuda dengan selempang M.Pd, disertai pesan bahwa ia sudah dinyatakan lulus dan berpesan AI hanya sebagai jembatan.',
    w: 720,
    h: 1315,
  },
  {
    label: '4 dari 11: Arista',
    judul: 'Seminar proposal di-ACC',
    inisial: 'A',
    nama: 'Arista',
    sub: 'Grup pengguna Mantra Riset',
    img: '/testimoni/arista-sempro-acc.webp',
    alt: 'Tangkapan layar pesan grup: Arista mengabarkan seminar proposalnya di-ACC dan dipersilakan lanjut.',
    w: 720,
    h: 1239,
  },
  {
    label: '5 dari 11: Nursalam',
    judul: 'Selesai sidang hasil',
    inisial: 'N',
    nama: 'Nursalam',
    sub: 'Ujian tesis, Pascasarjana',
    img: '/testimoni/nursalam-sidang-hasil.webp',
    alt: 'Tangkapan layar pesan grup: foto meja sidang, disertai pesan bahwa ia sudah selesai sidang hasil dan berpamitan dari grup.',
    w: 720,
    h: 1306,
  },
  {
    label: '6 dari 11: Fikri',
    judul: 'Lulus sidang skripsi',
    inisial: 'F',
    nama: 'Fikri',
    sub: 'Ilmu Keperawatan',
    img: '/testimoni/fikri-lulus-sidang.webp',
    alt: 'Tangkapan layar pesan grup: foto seusai sidang skripsi di depan layar presentasi, disertai ucapan terima kasih.',
    w: 720,
    h: 1262,
  },
  {
    label: '7 dari 11: Anggota grup',
    judul: 'Artikel jurnal sampai tahap copyediting',
    inisial: 'A',
    nama: 'Anggota grup',
    sub: 'Proses submit di OJS',
    img: '/testimoni/jurnal-tahap-copyediting.webp',
    alt: 'Tangkapan layar pesan grup: tangkapan dasbor OJS yang menunjukkan naskah sudah melewati review dan masuk tahap copyediting.',
    w: 720,
    h: 1600,
  },
  {
    label: '8 dari 11: Monika',
    judul: 'Selesai sidang, tinggal menuju wisuda',
    inisial: 'M',
    nama: 'Monika',
    sub: 'Grup pengguna Mantra Riset',
    img: '/testimoni/monika-selesai-sidang.webp',
    alt: 'Tangkapan layar pesan grup: Monika berpamitan dari grup karena sudah menyelesaikan sidang dan sebentar lagi wisuda, disertai ucapan terima kasih kepada Mantra Riset.',
    w: 589,
    h: 1280,
  },
  {
    label: '9 dari 11: Dewi',
    judul: 'Similarity Turnitin 8%',
    inisial: 'D',
    nama: 'Dewi',
    sub: 'Laporan Turnitin dibagikan di grup',
    img: '/testimoni/dewi-turnitin-8-persen.webp',
    alt: 'Tangkapan layar pesan grup: laporan Turnitin dengan similarity index 8 persen — 6 persen sumber internet, 5 persen publikasi, 2 persen makalah mahasiswa — beserta daftar sumber kecocokannya yang semuanya di bawah 1 persen.',
    w: 720,
    h: 1565,
  },
  {
    label: '10 dari 11: Anggota grup',
    judul: 'Selesai, sudah mendaftar yudisium',
    inisial: 'A',
    nama: 'Anggota grup',
    sub: 'Pengguna sejak awal peluncuran',
    img: '/testimoni/yudisium-dibimbing-sejak-awal.webp',
    alt: 'Tangkapan layar pesan grup: seorang pengguna berterima kasih karena dibimbing sejak awal peluncuran, menyebut permintaannya soal olah data SmartPLS akhirnya ditambahkan, dan mengabarkan kini sudah selesai serta mendaftar yudisium.',
    w: 589,
    h: 1280,
  },
  {
    label: '11 dari 11: Erwin',
    judul: 'Kuesioner penelitian tersusun otomatis',
    inisial: 'E',
    nama: 'Erwin',
    sub: 'Tanggapan atas fitur penyusun soal kuesioner',
    img: '/testimoni/erwin-penyusun-kuesioner.webp',
    alt: 'Tangkapan layar pesan grup: Erwin menanggapi fitur penyusun soal kuesioner otomatis, menyebut penyusunan instrumen penelitian jadi lebih cepat dan terarah tanpa perlu menyusun kuesioner dari awal.',
    w: 720,
    h: 1565,
  },
];

const SLIDE =
  'flex w-[80%] shrink-0 snap-start flex-col rounded-2xl border border-blue-100/70 bg-card p-3 text-brand-dark sm:w-[46%] shadow-[0_6px_22px_-10px_rgba(96,165,250,0.35)] dark:border-line dark:shadow-[0_6px_22px_-10px_rgba(96,165,250,0.18)] md:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_2.5rem)/3)] md:[transform:translateX(var(--geser))] md:transition-transform md:duration-500 md:ease-out motion-reduce:transition-none';
const TOMBOL_SLIDE =
  'group relative block h-[340px] w-full overflow-hidden rounded-xl bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai md:h-[380px]';

export default function Page() {
  return (
    <>
      <InteraksiPublik />
      <PaketAksi />
      <div className="py-10 sm:py-14">
        <div className="mx-auto w-full max-w-xl px-4">
          <Link className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline" href="/paket">
            <Ikon nama="arrow-left" className="size-4" /> Semua paket
          </Link>
          <div className="flex items-center gap-3 rounded-card bg-gradient-to-br from-ai/15 to-ai/5 px-5 py-4">
            <span className="flex size-12 items-center justify-center rounded-xl bg-ai/15 text-ai">
              <Ikon nama="crown" className="size-6" />
            </span>
            <div>
              <img src="/logo-mantra.svg" alt="Mantra Riset" className="mb-1 h-4 w-auto opacity-80" />
              <p className="inline-block rounded px-1.5 py-0.5 text-xs font-bold uppercase tracking-widest bg-ai/10 text-ai">PROFESOR</p>
            </div>
          </div>
          <h1 className="mt-5 font-heading text-2xl font-bold text-brand-dark">Paket Profesor</h1>
          <p className="mt-1 text-sm font-semibold text-muted-fg">Skripsi · Tesis · Disertasi · Artikel</p>
          <div className="mt-4 rounded-card border border-brand-blue/30 bg-brand-blue/5 p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-heading text-4xl font-bold leading-tight text-brand-dark sm:text-5xl">{`Rp${NB}159.000`}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-y-2 border-t border-brand-blue/20 pt-3 text-xs text-muted-fg">
              <span className="px-1">per bulan</span>
              <span aria-hidden="true" className="hidden h-4 w-px bg-brand-blue/20 sm:block"></span>
              <span className="px-1">Masa aktif <b className="text-brand-dark">{'45'} hari</b></span>
            </div>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-muted-fg">
              <Ikon nama="shopping-bag" className="size-3.5" /> 4.800+ terjual
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-fg">{'Bisa untuk skripsi (S1) maupun kebutuhan tingkat lanjut: semua fitur Mahasiswa plus Tesis (S2), Disertasi (S3), konversi skripsi → artikel, serta draf artikel jurnal Sinta & Scopus dengan verifikasi kecocokan referensi.'}</p>
          <div className="mt-6 rounded-card border border-line bg-card p-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-muted">Yang kamu dapat</p>
            <ul className="space-y-2.5">
              {FITUR.map((f, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                    <Ikon nama="check" className="size-3.5" />
                  </span>
                  <div>
                    <span className="text-sm font-semibold text-brand-dark">{f.judul}</span>
                    {f.ket ? <p className="text-xs text-muted-fg">{f.ket}</p> : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-6 text-center text-xs text-muted-fg">Bayar langsung tanpa daftar — aktif otomatis setelah lunas.</p>
          <div id="pilih-durasi" className="mt-5 scroll-mt-24">
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">Hemat dengan durasi lebih panjang</p>
            <div className="space-y-2">
              {DURASI.map((d, i) => (
                <div key={i} className="flex items-center justify-between gap-3 rounded-card border border-line bg-card p-3">
                  <div>
                    <p className="text-sm font-semibold text-brand-dark">{d.nama}</p>
                    <p className="text-xs text-muted-fg">
                      <span className="font-semibold text-brand-dark">{`Rp${NB}${d.harga}`}</span>
                      {' · ≈ '}
                      {`Rp${NB}${d.perBulan}`}
                      {'/bln'}
                      {` · ${d.hari} hari`}
                    </p>
                    <p className="text-xs text-muted-fg">
                      {d.kredit}
                      {' kredit ≈ '}
                      {d.jml}
                      {' skripsi lengkap Bab 1–5'}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <button className={`${BTN_OUT} py-2 h-9 px-4 text-xs`} type="button">
                      Pilih{' '}
                      <Ikon nama="arrow-right" className="size-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <p className="px-1 text-[11px] leading-snug text-muted-fg">
              Jumlah skripsi dihitung
              {' '}
              {'bila kreditnya hanya dipakai menulis bab — parafrase, cek plagiasi, PPT & simulasi sidang memakai kredit yang sama'}
              {'.'}
            </p>
          </div>
          <p className="mt-6 text-center text-xs text-muted-fg">
            Butuh coba dulu? <Link className="font-semibold text-brand-blue" href="/dashboard/member">Mulai gratis</Link> ·{' '}
            Hanya mengerjakan skripsi S1? <Link className="font-semibold text-brand-blue" href="/paket/mahasiswa">Paket Mahasiswa</Link> lebih hemat
          </p>
        </div>
        <section className="py-14 md:py-20" aria-labelledby="testimoni-judul">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-xs font-semibold text-muted-fg">
                  <Ikon nama="message-circle" className="size-3.5" /> Testimoni asli pengguna
                </span>
                <h2 id="testimoni-judul" className="mt-3 font-heading text-2xl leading-tight text-brand-dark md:text-4xl">Mereka sudah sampai garis akhir</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-fg md:text-base">Tangkapan layar asli dari grup pengguna Mantra Riset — dikirim sendiri oleh penggunanya, apa adanya.</p>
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
                  <article key={i} aria-roledescription="slide" aria-label={t.label} className={SLIDE}>
                    <button type="button" aria-label={`Perbesar tangkapan layar testimoni ${t.nama}`} className={TOMBOL_SLIDE}>
                      <img src={t.img} alt={t.alt} width={t.w} height={t.h} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-3 pb-3 pt-14 text-xs font-semibold text-white">
                        <Ikon nama="maximize2" className="size-3.5" /> Ketuk untuk baca utuh
                      </span>
                    </button>
                    <div className="flex flex-1 flex-col px-2 pb-1.5 pt-4">
                      <p className="font-heading text-base leading-snug md:text-[17px]">{t.judul}</p>
                      <div className="mt-auto flex items-center gap-3 pt-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-sm font-bold text-brand-blue" aria-hidden="true">{t.inisial}</span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">{t.nama}</p>
                          <p className="truncate text-xs text-muted-fg">{t.sub}</p>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <div className="mt-7 hidden justify-center gap-1.5 md:flex">
                {Array.from({ length: 9 }, (_, i) => (
                  <button key={i} type="button" aria-label={`Ke posisi ${i + 1} dari 9`} aria-current={i === 0 ? 'true' : 'false'} className={i === 0 ? 'h-1.5 rounded-full transition-all w-6 bg-ai' : 'h-1.5 rounded-full transition-all w-1.5 bg-line-kuat hover:bg-muted-fg'}></button>
                ))}
              </div>
            </div>
          </div>
        </section>
        <div className="sticky bottom-0 z-30 mt-6 border-t-2 border-line bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur supports-[backdrop-filter]:bg-card/80">
          <div className="mx-auto flex w-full max-w-xl items-stretch gap-2 px-4 py-3">
            <Link href="/wa-admin?teks=Halo%2C%20saya%20mau%20tanya%20tentang%20Paket%20Profesor%20Mantra%20Riset." target="_blank" rel="noopener noreferrer" aria-label="Tanya via WhatsApp" className="flex w-12 shrink-0 items-center justify-center rounded-lg border border-success text-success transition-colors hover:bg-success/10">
              <Ikon nama="message-circle" className="size-5" />
            </Link>
            <div className="min-w-0 flex-1">
              <button className={`${BTN} h-11 px-5 py-2 w-full`}>
                {`Beli Sekarang · Rp${NB}159.000`}{' '}
                <Ikon nama="arrow-right" className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
