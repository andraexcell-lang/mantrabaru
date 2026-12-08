// Halaman replika dari capture live: dashboard__member__proyek
// Dibuat mengikuti docs/PANDUAN-REPLIKA.md (urutan class + simpul teks).
import MemberAksi from '@/components/MemberAksi';
import ProyekNyata from '@/components/ProyekNyata';
export const dynamic = 'force-dynamic';
export const metadata = { title: { absolute: "Proyek Penelitian | Mantra Riset" } };

export default function Page() {
  return (
    <>
    <MemberAksi />
    <div className="mx-auto max-w-5xl space-y-5">
      <div>
        <h1 className="text-xl font-heading text-brand-dark">
          {"Proyek Penelitian"}
        </h1>
        <p className="mt-1 text-sm text-muted-fg">
          {"Buat skripsi, tesis, disertasi, atau artikel jurnal — semua di satu tempat."}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        <a href="/dashboard/member/proyek-baru?jenis=skripsi">
          <div className="rounded-card border-kotak border-line bg-card shadow-soft flex h-full items-start gap-3 rounded-xl p-3.5 transition-all duration-300 hover:border-line-kuat hover:ring-1 hover:ring-brand-blue/30">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
              <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-full text-white bg-brand-blue" style={{width: "24px", height: "24px"}}>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap">
                  <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z">
                  </path>
                  <path d="M22 10v6">
                  </path>
                  <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5">
                  </path>
                </svg>
              </span>
            </span>
            <div>
              <h3 className="font-heading text-sm leading-tight text-brand-dark">
                {"Buat Skripsi"}
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                {"S1 — Bab 1–5 lengkap"}
              </p>
            </div>
          </div>
        </a>
        <a href="/dashboard/member/proyek-baru?jenis=tesis">
          <div className="rounded-card border-kotak border-line bg-card shadow-soft flex h-full items-start gap-3 rounded-xl p-3.5 transition-all duration-300 hover:border-line-kuat hover:ring-1 hover:ring-brand-blue/30">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-ai/10 text-ai">
              <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-full text-white bg-ai" style={{width: "24px", height: "24px"}}>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zoom-in">
                  <circle cx="11" cy="11" r="8">
                  </circle>
                  <line x1="21" x2="16.65" y1="21" y2="16.65">
                  </line>
                  <line x1="11" x2="11" y1="8" y2="14">
                  </line>
                  <line x1="8" x2="14" y1="11" y2="11">
                  </line>
                </svg>
              </span>
            </span>
            <div>
              <h3 className="font-heading text-sm leading-tight text-brand-dark">
                {"Buat Tesis"}
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                {"S2 — analisis kritis"}
              </p>
            </div>
          </div>
        </a>
        <a href="/dashboard/member/proyek-baru?jenis=disertasi">
          <div className="rounded-card border-kotak border-line bg-card shadow-soft flex h-full items-start gap-3 rounded-xl p-3.5 transition-all duration-300 hover:border-line-kuat hover:ring-1 hover:ring-brand-blue/30">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
              <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-full text-white bg-violet-600 dark:bg-violet-500" style={{width: "24px", height: "24px"}}>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-lightbulb">
                  <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5">
                  </path>
                  <path d="M9 18h6">
                  </path>
                  <path d="M10 22h4">
                  </path>
                </svg>
              </span>
            </span>
            <div>
              <h3 className="font-heading text-sm leading-tight text-brand-dark">
                {"Buat Disertasi"}
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                {"S3 — novelty kuat"}
              </p>
            </div>
          </div>
        </a>
        <a href="/dashboard/member/artikel-sinta/baru">
          <div className="rounded-card border-kotak border-line bg-card shadow-soft flex h-full items-start gap-3 rounded-xl p-3.5 transition-all duration-300 hover:border-line-kuat hover:ring-1 hover:ring-brand-blue/30">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg text-success bg-success/10">
              <span className="relative inline-block shrink-0" style={{width: "32px", height: "32px"}} aria-hidden="true">
                <img src="/sinta/wayang.png" alt="" width="32" height="32" className="size-full rounded-full object-contain" />
              </span>
            </span>
            <div>
              <h3 className="font-heading text-sm leading-tight text-brand-dark">
                {"Artikel Sinta"}
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                {"Jurnal terakreditasi"}
              </p>
            </div>
          </div>
        </a>
        <a href="/dashboard/member/artikel-sinta/baru?scopus=1">
          <div className="rounded-card border-kotak border-line bg-card shadow-soft flex h-full items-start gap-3 rounded-xl p-3.5 transition-all duration-300 hover:border-line-kuat hover:ring-1 hover:ring-brand-blue/30">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg text-brand-blue bg-brand-blue/10">
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
                <circle cx="12" cy="12" r="12" fill="#d64f3f">
                </circle>
                <text x="12" y="12" fill="#fff" fontSize="12" fontWeight="700" textAnchor="middle" dominantBaseline="central" fontFamily="system-ui, sans-serif">
                  {"Q"}
                </text>
              </svg>
            </span>
            <div>
              <h3 className="font-heading text-sm leading-tight text-brand-dark">
                {"Artikel Scopus"}
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                {"Jurnal internasional (Q1–Q4)"}
              </p>
            </div>
          </div>
        </a>
        <a href="/dashboard/member/artikel-sinta/baru?ubahSkripsi=1">
          <div className="rounded-card border-kotak border-line bg-card shadow-soft flex h-full items-start gap-3 rounded-xl p-3.5 transition-all duration-300 hover:border-line-kuat hover:ring-1 hover:ring-brand-blue/30">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg text-accent bg-accent/10">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-file-symlink size-5">
                <path d="m10 18 3-3-3-3">
                </path>
                <path d="M14 2v4a2 2 0 0 0 2 2h4">
                </path>
                <path d="M4 11V4a2 2 0 0 1 2-2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7">
                </path>
              </svg>
            </span>
            <div>
              <h3 className="font-heading text-sm leading-tight text-brand-dark">
                {"Ubah Skripsi → Artikel"}
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                {"Skripsi/tesis jadi artikel jurnal"}
              </p>
            </div>
          </div>
        </a>
        <a href="/dashboard/member/tuton">
          <div className="rounded-card border-kotak border-line bg-card shadow-soft flex h-full items-start gap-3 rounded-xl p-3.5 transition-all duration-300 hover:border-line-kuat hover:ring-1 hover:ring-brand-blue/30">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-transparent dark:bg-white">
              <img src="/ut/logo.png" alt="" width="34" height="34" aria-hidden="true" className="shrink-0 object-contain" />
            </span>
            <div>
              <h3 className="font-heading text-sm leading-tight text-brand-dark">
                {"Tuton UT"}
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                {"Tugas & Diskusi Tutorial Online"}
              </p>
            </div>
          </div>
        </a>
        <a href="/dashboard/member/karil">
          <div className="rounded-card border-kotak border-line bg-card shadow-soft flex h-full items-start gap-3 rounded-xl p-3.5 transition-all duration-300 hover:border-line-kuat hover:ring-1 hover:ring-brand-blue/30">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-transparent dark:bg-white">
              <img src="/ut/logo.png" alt="" width="34" height="34" aria-hidden="true" className="shrink-0 object-contain" />
            </span>
            <div>
              <h3 className="font-heading text-sm leading-tight text-brand-dark">
                {"Karil UT"}
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                {"Artikel Karya Ilmiah UT"}
              </p>
            </div>
          </div>
        </a>
      </div>
      <div>
        <div className="rounded-card border-kotak border-line bg-card shadow-soft rounded-xl p-0">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
            <h2 className="font-heading text-[15px] text-brand-dark">
              {"Proyek kamu"}
            </h2>
            <div className="flex items-center gap-1 rounded-lg bg-surface p-0.5">
              <button aria-pressed="true" className="rounded-md px-3 py-1 text-xs font-medium transition-colors bg-card text-brand-blue shadow-sm">
                {"Semua"}
              </button>
              <button aria-pressed="false" className="rounded-md px-3 py-1 text-xs font-medium transition-colors text-muted-fg hover:text-brand-dark">
                {"Skripsi"}
              </button>
              <button aria-pressed="false" className="rounded-md px-3 py-1 text-xs font-medium transition-colors text-muted-fg hover:text-brand-dark">
                {"Artikel"}
              </button>
            </div>
          </div>
          <ul className="divide-y divide-line">
            <li className="flex items-start gap-3 px-4 py-3 transition-colors hover:bg-surface sm:items-center">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-full text-white bg-brand-blue" style={{width: "22px", height: "22px"}}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap">
                    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z">
                    </path>
                    <path d="M22 10v6">
                    </path>
                    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5">
                    </path>
                  </svg>
                </span>
              </span>
              <a className="min-w-0 flex-1" href="/dashboard/member/studio/09dbb143-751e-4d62-a514-618c1f349816">
                <p className="line-clamp-2 pr-2 text-sm font-semibold leading-snug text-brand-dark sm:line-clamp-none sm:truncate">
                  {"Pengaruh Motivasi Kerja dan Budaya Organisasi terhadap Kinerja Pegawai Dinas Pendidikan Kota Medan"}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-brand-blue/10 text-brand-blue shrink-0">
                    {"Skripsi"}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-secondary text-muted-fg shrink-0">
                    {"S1"}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar-days size-3" aria-hidden="true">
                      <path d="M8 2v4">
                      </path>
                      <path d="M16 2v4">
                      </path>
                      <rect width="18" height="18" x="3" y="4" rx="2">
                      </rect>
                      <path d="M3 10h18">
                      </path>
                      <path d="M8 14h.01">
                      </path>
                      <path d="M12 14h.01">
                      </path>
                      <path d="M16 14h.01">
                      </path>
                      <path d="M8 18h.01">
                      </path>
                      <path d="M12 18h.01">
                      </path>
                      <path d="M16 18h.01">
                      </path>
                    </svg>
                    <span className="sr-only sm:not-sr-only">
                      {"Diperbarui"}
                    </span>
                    {"7 Desember 2026"}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2 sm:hidden">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" aria-label="Kemajuan 100 persen">
                    <div className="h-full rounded-full bg-brand-blue" style={{width: "100%"}}>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold tabular-nums text-muted-fg">
                    {"5"}
                    {"/"}
                    {"5"}
                    {" bab · "}
                    {"100"}
                    {"%"}
                  </span>
                </div>
              </a>
              <div className="hidden w-40 shrink-0 sm:block">
                <p className="text-right text-xs font-semibold text-muted-fg">
                  {"5"}
                  {"/"}
                  {"5"}
                  {" bab"}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" aria-label="Kemajuan 100 persen">
                    <div className="h-full rounded-full bg-brand-blue" style={{width: "100%"}}>
                    </div>
                  </div>
                  <span className="w-9 shrink-0 text-right text-xs font-semibold text-brand-dark">
                    {"100"}
                    {"%"}
                  </span>
                </div>
              </div>
              <button aria-label="Hapus proyek" className="-mr-2 -mt-1 shrink-0 rounded-md p-2 text-muted transition-colors hover:bg-danger/10 hover:text-danger sm:m-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash2 size-4">
                  <path d="M3 6h18">
                  </path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6">
                  </path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2">
                  </path>
                  <line x1="10" x2="10" y1="11" y2="17">
                  </line>
                  <line x1="14" x2="14" y1="11" y2="17">
                  </line>
                </svg>
              </button>
            </li>
            <li className="flex items-start gap-3 px-4 py-3 transition-colors hover:bg-surface sm:items-center">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-full text-white bg-brand-blue" style={{width: "22px", height: "22px"}}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap">
                    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z">
                    </path>
                    <path d="M22 10v6">
                    </path>
                    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5">
                    </path>
                  </svg>
                </span>
              </span>
              <a className="min-w-0 flex-1" href="/dashboard/member/studio/8ee249b2-1f79-447c-afc6-97d503e85a24">
                <p className="line-clamp-2 pr-2 text-sm font-semibold leading-snug text-brand-dark sm:line-clamp-none sm:truncate">
                  {"PENGARUH BUDAYA KERJA DIGITAL DAN BEBAN KERJA BERLEBIH TERHADAP KINERJA ASN MELALUI MOTIVASI KERJA DI SEKRETARIAT DAERAH KABUPATEN PALI"}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-brand-blue/10 text-brand-blue shrink-0">
                    {"Skripsi"}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-secondary text-muted-fg shrink-0">
                    {"S1"}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar-days size-3" aria-hidden="true">
                      <path d="M8 2v4">
                      </path>
                      <path d="M16 2v4">
                      </path>
                      <rect width="18" height="18" x="3" y="4" rx="2">
                      </rect>
                      <path d="M3 10h18">
                      </path>
                      <path d="M8 14h.01">
                      </path>
                      <path d="M12 14h.01">
                      </path>
                      <path d="M16 14h.01">
                      </path>
                      <path d="M8 18h.01">
                      </path>
                      <path d="M12 18h.01">
                      </path>
                      <path d="M16 18h.01">
                      </path>
                    </svg>
                    <span className="sr-only sm:not-sr-only">
                      {"Diperbarui"}
                    </span>
                    {"5 Desember 2026"}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2 sm:hidden">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" aria-label="Kemajuan 0 persen">
                    <div className="h-full rounded-full bg-brand-blue" style={{width: "0%"}}>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold tabular-nums text-muted-fg">
                    {"0"}
                    {"/"}
                    {"5"}
                    {" bab · "}
                    {"0"}
                    {"%"}
                  </span>
                </div>
              </a>
              <div className="hidden w-40 shrink-0 sm:block">
                <p className="text-right text-xs font-semibold text-muted-fg">
                  {"0"}
                  {"/"}
                  {"5"}
                  {" bab"}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" aria-label="Kemajuan 0 persen">
                    <div className="h-full rounded-full bg-brand-blue" style={{width: "0%"}}>
                    </div>
                  </div>
                  <span className="w-9 shrink-0 text-right text-xs font-semibold text-brand-dark">
                    {"0"}
                    {"%"}
                  </span>
                </div>
              </div>
              <button aria-label="Hapus proyek" className="-mr-2 -mt-1 shrink-0 rounded-md p-2 text-muted transition-colors hover:bg-danger/10 hover:text-danger sm:m-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash2 size-4">
                  <path d="M3 6h18">
                  </path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6">
                  </path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2">
                  </path>
                  <line x1="10" x2="10" y1="11" y2="17">
                  </line>
                  <line x1="14" x2="14" y1="11" y2="17">
                  </line>
                </svg>
              </button>
            </li>
            <li className="flex items-start gap-3 px-4 py-3 transition-colors hover:bg-surface sm:items-center">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-full text-white bg-brand-blue" style={{width: "22px", height: "22px"}}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap">
                    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z">
                    </path>
                    <path d="M22 10v6">
                    </path>
                    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5">
                    </path>
                  </svg>
                </span>
              </span>
              <a className="min-w-0 flex-1" href="/dashboard/member/studio/706d725f-efdc-46d3-92c5-6e6a7a41bcb1">
                <p className="line-clamp-2 pr-2 text-sm font-semibold leading-snug text-brand-dark sm:line-clamp-none sm:truncate">
                  {"Pengaruh Motivasi Kerja dan Budaya Organisasi terhadap Kinerja Pegawai Dinas Pendidikan Kota Malang"}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-brand-blue/10 text-brand-blue shrink-0">
                    {"Skripsi"}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-secondary text-muted-fg shrink-0">
                    {"S1"}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar-days size-3" aria-hidden="true">
                      <path d="M8 2v4">
                      </path>
                      <path d="M16 2v4">
                      </path>
                      <rect width="18" height="18" x="3" y="4" rx="2">
                      </rect>
                      <path d="M3 10h18">
                      </path>
                      <path d="M8 14h.01">
                      </path>
                      <path d="M12 14h.01">
                      </path>
                      <path d="M16 14h.01">
                      </path>
                      <path d="M8 18h.01">
                      </path>
                      <path d="M12 18h.01">
                      </path>
                      <path d="M16 18h.01">
                      </path>
                    </svg>
                    <span className="sr-only sm:not-sr-only">
                      {"Diperbarui"}
                    </span>
                    {"30 November 2026"}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2 sm:hidden">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" aria-label="Kemajuan 60 persen">
                    <div className="h-full rounded-full bg-brand-blue" style={{width: "60%"}}>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold tabular-nums text-muted-fg">
                    {"3"}
                    {"/"}
                    {"5"}
                    {" bab · "}
                    {"60"}
                    {"%"}
                  </span>
                </div>
              </a>
              <div className="hidden w-40 shrink-0 sm:block">
                <p className="text-right text-xs font-semibold text-muted-fg">
                  {"3"}
                  {"/"}
                  {"5"}
                  {" bab"}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" aria-label="Kemajuan 60 persen">
                    <div className="h-full rounded-full bg-brand-blue" style={{width: "60%"}}>
                    </div>
                  </div>
                  <span className="w-9 shrink-0 text-right text-xs font-semibold text-brand-dark">
                    {"60"}
                    {"%"}
                  </span>
                </div>
              </div>
              <button aria-label="Hapus proyek" className="-mr-2 -mt-1 shrink-0 rounded-md p-2 text-muted transition-colors hover:bg-danger/10 hover:text-danger sm:m-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash2 size-4">
                  <path d="M3 6h18">
                  </path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6">
                  </path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2">
                  </path>
                  <line x1="10" x2="10" y1="11" y2="17">
                  </line>
                  <line x1="14" x2="14" y1="11" y2="17">
                  </line>
                </svg>
              </button>
            </li>
            <li className="flex items-start gap-3 px-4 py-3 transition-colors hover:bg-surface sm:items-center">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-full text-white bg-brand-blue" style={{width: "22px", height: "22px"}}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap">
                    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z">
                    </path>
                    <path d="M22 10v6">
                    </path>
                    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5">
                    </path>
                  </svg>
                </span>
              </span>
              <a className="min-w-0 flex-1" href="/dashboard/member/studio/c79e4bc0-4b43-4d3d-b0f2-41977e9c9f6c">
                <p className="line-clamp-2 pr-2 text-sm font-semibold leading-snug text-brand-dark sm:line-clamp-none sm:truncate">
                  {"PENGARUH MOTIVASI KERJA DAN DISIPLIN KERJA TERHADAP KINERJA PEGAWAI DINAS PEDIDIKAN KOTA MAGELANG"}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-brand-blue/10 text-brand-blue shrink-0">
                    {"Skripsi"}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-secondary text-muted-fg shrink-0">
                    {"S1"}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar-days size-3" aria-hidden="true">
                      <path d="M8 2v4">
                      </path>
                      <path d="M16 2v4">
                      </path>
                      <rect width="18" height="18" x="3" y="4" rx="2">
                      </rect>
                      <path d="M3 10h18">
                      </path>
                      <path d="M8 14h.01">
                      </path>
                      <path d="M12 14h.01">
                      </path>
                      <path d="M16 14h.01">
                      </path>
                      <path d="M8 18h.01">
                      </path>
                      <path d="M12 18h.01">
                      </path>
                      <path d="M16 18h.01">
                      </path>
                    </svg>
                    <span className="sr-only sm:not-sr-only">
                      {"Diperbarui"}
                    </span>
                    {"3 November 2026"}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2 sm:hidden">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" aria-label="Kemajuan 0 persen">
                    <div className="h-full rounded-full bg-brand-blue" style={{width: "0%"}}>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold tabular-nums text-muted-fg">
                    {"0"}
                    {"/"}
                    {"5"}
                    {" bab · "}
                    {"0"}
                    {"%"}
                  </span>
                </div>
              </a>
              <div className="hidden w-40 shrink-0 sm:block">
                <p className="text-right text-xs font-semibold text-muted-fg">
                  {"0"}
                  {"/"}
                  {"5"}
                  {" bab"}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" aria-label="Kemajuan 0 persen">
                    <div className="h-full rounded-full bg-brand-blue" style={{width: "0%"}}>
                    </div>
                  </div>
                  <span className="w-9 shrink-0 text-right text-xs font-semibold text-brand-dark">
                    {"0"}
                    {"%"}
                  </span>
                </div>
              </div>
              <button aria-label="Hapus proyek" className="-mr-2 -mt-1 shrink-0 rounded-md p-2 text-muted transition-colors hover:bg-danger/10 hover:text-danger sm:m-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash2 size-4">
                  <path d="M3 6h18">
                  </path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6">
                  </path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2">
                  </path>
                  <line x1="10" x2="10" y1="11" y2="17">
                  </line>
                  <line x1="14" x2="14" y1="11" y2="17">
                  </line>
                </svg>
              </button>
            </li>
          </ul>
        </div>
        <ProyekNyata />
      </div>
    </div>
    </>
  );
}
