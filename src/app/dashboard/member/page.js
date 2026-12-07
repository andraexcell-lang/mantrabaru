// Halaman replika dari capture live: dashboard__member
// Dibuat mengikuti docs/PANDUAN-REPLIKA.md (urutan class + simpul teks).
import MemberAksi from '@/components/MemberAksi';
export const dynamic = 'force-dynamic';
export const metadata = { title: "Mantra Riset — Dari skripsi sampai artikel jurnal — lebih cepat, kredibel, sesuai standar akademik." };

export default function Page() {
  return (
    <>
    <MemberAksi />
    <div className="mb-4 space-y-3 empty:hidden">
      <div className="rounded-card border-line bg-card shadow-soft mr-strip-hp relative overflow-hidden border-0 bg-gradient-to-br from-brand-blue to-indigo-500 p-4 text-white shadow-md">
        <button type="button" aria-label="Tutup" className="absolute right-3 top-3 rounded-full p-1 text-white/80 hover:bg-white/15">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x size-4">
            <path d="M18 6 6 18">
            </path>
            <path d="m6 6 12 12">
            </path>
          </svg>
        </button>
        <div className="flex items-start gap-3 pr-6">
          <img alt="" className="size-12 shrink-0 rounded-2xl shadow-sm" src="/pwa/ikon-192.png" />
          <div className="min-w-0 space-y-1">
            <p className="font-semibold">
              {"Install App Mantra Riset"}
            </p>
            <p className="text-sm text-white/85">
              {"Buka Mantra Riset langsung dari layar utama HP-mu — tanpa Play Store, tanpa mengunduh berkas apa pun."}
            </p>
          </div>
        </div>
        <div className="mt-3 space-y-3 text-sm">
          <div className="space-y-3">
            <button className="inline-flex items-center justify-center whitespace-nowrap rounded-full font-sans transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-9 px-4 text-[13px] gap-2 bg-white font-bold text-brand-blue hover:bg-white/90" type="button">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-download size-4">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4">
                </path>
                <polyline points="7 10 12 15 17 10">
                </polyline>
                <line x1="12" x2="12" y1="15" y2="3">
                </line>
              </svg>
              {" Install sekarang"}
            </button>
          </div>
        </div>
      </div>
    </div>
    <div className="mx-auto max-w-5xl space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
        <a className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 bg-brand-blue text-white hover:bg-brand-blue/90 py-2 h-9 px-3.5 sm:h-8 sm:px-3" href="/dashboard/member/proyek-baru">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus size-4">
            <path d="M5 12h14">
            </path>
            <path d="M12 5v14">
            </path>
          </svg>
          {" Proyek Baru"}
        </a>
        <div className="flex items-center gap-2">
          <div className="relative">
            <button className="relative rounded-full p-2 text-muted-fg hover:bg-secondary hover:text-brand-dark" aria-label="Notifikasi">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bell size-5">
                <path d="M10.268 21a2 2 0 0 0 3.464 0">
                </path>
                <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326">
                </path>
              </svg>
              <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-danger ring-2 ring-surface">
              </span>
            </button>
          </div>
          <div className="relative">
            <button className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 hover:bg-secondary" aria-label="Menu akun">
              <span className="flex size-8 items-center justify-center rounded-full bg-brand-blue text-sm font-bold text-white">
                {"D"}
              </span>
              <span className="hidden max-w-[120px] truncate text-sm font-semibold text-brand-dark sm:inline">
                {"dedi busro5"}
              </span>
            </button>
          </div>
        </div>
      </div>
      <div className="cursor-text rounded-2xl border border-line-kuat bg-card shadow-sm transition-shadow hover:shadow-md focus-within:border-brand-dark/40 focus-within:shadow-md p-2 pl-4">
        <div className="flex items-center gap-3">
          <img src="/logo-mantra.svg" alt="" className="shrink-0 size-5" />
          <div className="relative min-w-0 flex-1">
            <input aria-label="Buka AI Mantra Riset" className="w-full bg-transparent text-brand-dark outline-none focus-visible:ring-0 focus-visible:ring-offset-0 text-sm py-1" defaultValue="" />
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center overflow-hidden text-muted text-sm">
              <span className="truncate sm:hidden">
                {"Tanya AI, atau ketik / untuk mulai…"}
              </span>
              <span className="hidden truncate sm:inline">
                {"Tanya AI Mantra Riset, atau ketik / untuk mulai membuat proyek…"}
              </span>
            </span>
          </div>
          <button type="button" aria-label="Buka asisten" className="flex shrink-0 items-center justify-center rounded-full bg-brand-dark text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark/30 size-9">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up size-4">
              <path d="m5 12 7-7 7 7">
              </path>
              <path d="M12 19V5">
              </path>
            </svg>
          </button>
        </div>
      </div>
      <div className="grid gap-2.5 lg:grid-cols-3">
        <div className="rounded-card shadow-soft relative overflow-hidden rounded-xl border border-[#B9D4FF] bg-[#E7F1FF] p-3 dark:border-[#2C4370] dark:bg-[#14243F] lg:col-span-2">
          <svg viewBox="0 0 120 104" fill="none" className="pointer-events-none absolute -top-1 right-2 hidden h-20 text-[#2875FF] sm:block" aria-hidden="true">
            <rect x="8" y="24" width="60" height="74" rx="7" fill="currentColor" opacity="0.14" transform="rotate(-9 38 61)">
            </rect>
            <rect x="42" y="10" width="66" height="82" rx="7" fill="currentColor" opacity="0.26">
            </rect>
            <rect x="54" y="28" width="42" height="6" rx="3" fill="currentColor" opacity="0.55">
            </rect>
            <rect x="54" y="42" width="33" height="6" rx="3" fill="currentColor" opacity="0.42">
            </rect>
            <rect x="54" y="56" width="39" height="6" rx="3" fill="currentColor" opacity="0.42">
            </rect>
            <rect x="54" y="70" width="24" height="6" rx="3" fill="currentColor" opacity="0.32">
            </rect>
          </svg>
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-chip bg-card px-2.5 py-1 text-xs font-medium text-[#2563EB] dark:bg-[#1B2E52] dark:text-[#93B4FF]">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock size-3" aria-hidden="true">
                <circle cx="12" cy="12" r="10">
                </circle>
                <polyline points="12 6 12 12 16 14">
                </polyline>
              </svg>
              {" Terakhir dibuat"}
            </span>
            <p className="mt-1.5 line-clamp-2 pr-0 font-heading text-base leading-snug text-brand-dark sm:pr-24">
              {"PENGARUH BUDAYA KERJA DIGITAL DAN BEBAN KERJA BERLEBIH TERHADAP KINERJA ASN MELALUI MOTIVASI KERJA DI SEKRETARIAT DAERAH KABUPATEN PALI"}
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#C6DAF5] dark:bg-[#2A3A55]" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" aria-label="Kemajuan 0 persen">
                <div className="h-full rounded-full bg-brand-blue" style={{width: "0%"}}>
                </div>
              </div>
              <span className="shrink-0 text-xs font-semibold text-brand-dark">
                {"0"}
                {"/"}
                {"5"}
                {" bab · "}
                {"0"}
                {"%"}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs text-[#7185A8] dark:text-muted">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar-days size-3.5" aria-hidden="true">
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
                {"Diperbarui "}
                {"5 Desember 2026"}
              </span>
              <a className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 bg-brand-blue text-white hover:bg-brand-blue/90 py-2 h-8 px-3" href="/dashboard/member/studio/8ee249b2-1f79-447c-afc6-97d503e85a24">
                {"Buka Proyek "}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right size-4">
                  <path d="M5 12h14">
                  </path>
                  <path d="m12 5 7 7-7 7">
                  </path>
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="rounded-card border-kotak shadow-soft rounded-xl p-3 border-[#B9D4FF] bg-[#E7F1FF] dark:border-[#2C4370] dark:bg-[#14243F]">
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-card text-brand-blue dark:bg-[#1B2E52]">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-crown size-4">
                <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z">
                </path>
                <path d="M5 21h14">
                </path>
              </svg>
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <p className="font-heading text-sm text-brand-dark">
                  {"Paket Free"}
                </p>
              </div>
            </div>
          </div>
          <p className="mt-2.5 flex items-center gap-2 text-sm text-brand-dark">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-coins size-4 shrink-0 text-muted" aria-hidden="true">
              <circle cx="8" cy="8" r="6">
              </circle>
              <path d="M18.09 10.37A6 6 0 1 1 10.34 18">
              </path>
              <path d="M7 6h1v4">
              </path>
              <path d="m16.71 13.88.7.71-2.82 2.82">
              </path>
            </svg>
            {"5 kredit tersisa"}
          </p>
          <a className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 border border-line-kuat bg-card text-brand-dark hover:bg-secondary px-5 py-2 mt-2.5 h-8 w-full" href="/dashboard/member/billing">
            {"Paket & Billing"}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right size-4">
              <path d="M5 12h14">
              </path>
              <path d="m12 5 7 7-7 7">
              </path>
            </svg>
          </a>
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-t pt-2.5 border-[#B9D4FF] dark:border-[#2C4370]">
            <button type="button" aria-expanded="false" className="flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:underline">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus size-3.5">
                <path d="M5 12h14">
                </path>
                <path d="M12 5v14">
                </path>
              </svg>
              {" Tambah Kredit"}
            </button>
            <a href="https://chat.whatsapp.com/FuAdLyKq7hL7inJGUEBvHU" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-semibold text-[#25D366] hover:underline">
              <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z">
                </path>
              </svg>
              {" Grup WA"}
            </a>
          </div>
        </div>
      </div>
      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <h2 className="font-heading text-[15px] text-brand-dark">
            {"Mulai buat karya"}
          </h2>
          <a className="flex shrink-0 items-center gap-1 text-xs font-semibold text-muted-fg hover:text-brand-blue" href="/dashboard/member/proyek">
            <span className="sm:hidden">
              {"Lihat semua"}
            </span>
            <span className="hidden sm:inline">
              {"Pilih jenis karya sesuai kebutuhanmu"}
            </span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right size-3.5">
              <path d="M5 12h14">
              </path>
              <path d="m12 5 7 7-7 7">
              </path>
            </svg>
          </a>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-6">
          <a className="" href="/dashboard/member/proyek-baru?jenis=skripsi">
            <div className="rounded-card bg-card shadow-soft flex h-full items-center gap-2 rounded-xl border-2 border-line-kuat p-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.06),0_3px_8px_rgba(15,23,42,0.08)] transition-all hover:-translate-y-px hover:border-brand-blue/40 hover:shadow-[0_2px_4px_rgba(15,23,42,0.08),0_6px_16px_rgba(15,23,42,0.10)] dark:shadow-none">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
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
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-heading text-sm leading-tight text-brand-dark">
                  {"Skripsi"}
                </h3>
                <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                  {"S1 · Bab 1–5 lengkap"}
                </p>
              </div>
            </div>
          </a>
          <a className="" href="/dashboard/member/proyek-baru?jenis=tesis">
            <div className="rounded-card bg-card shadow-soft flex h-full items-center gap-2 rounded-xl border-2 border-line-kuat p-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.06),0_3px_8px_rgba(15,23,42,0.08)] transition-all hover:-translate-y-px hover:border-brand-blue/40 hover:shadow-[0_2px_4px_rgba(15,23,42,0.08),0_6px_16px_rgba(15,23,42,0.10)] dark:shadow-none">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-ai/10 text-ai">
                <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-full text-white bg-ai" style={{width: "22px", height: "22px"}}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zoom-in">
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
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-heading text-sm leading-tight text-brand-dark">
                  {"Tesis"}
                </h3>
                <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                  {"S2 · Analisis mendalam"}
                </p>
              </div>
            </div>
          </a>
          <a className="" href="/dashboard/member/proyek-baru?jenis=disertasi">
            <div className="rounded-card bg-card shadow-soft flex h-full items-center gap-2 rounded-xl border-2 border-line-kuat p-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.06),0_3px_8px_rgba(15,23,42,0.08)] transition-all hover:-translate-y-px hover:border-brand-blue/40 hover:shadow-[0_2px_4px_rgba(15,23,42,0.08),0_6px_16px_rgba(15,23,42,0.10)] dark:shadow-none">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
                <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-full text-white bg-violet-600 dark:bg-violet-500" style={{width: "22px", height: "22px"}}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-lightbulb">
                    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5">
                    </path>
                    <path d="M9 18h6">
                    </path>
                    <path d="M10 22h4">
                    </path>
                  </svg>
                </span>
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-heading text-sm leading-tight text-brand-dark">
                  {"Disertasi"}
                </h3>
                <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                  {"S3 · Kebaruan penelitian"}
                </p>
              </div>
            </div>
          </a>
          <a className="" href="/dashboard/member/artikel-sinta">
            <div className="rounded-card bg-card shadow-soft flex h-full items-center gap-2 rounded-xl border-2 border-line-kuat p-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.06),0_3px_8px_rgba(15,23,42,0.08)] transition-all hover:-translate-y-px hover:border-brand-blue/40 hover:shadow-[0_2px_4px_rgba(15,23,42,0.08),0_6px_16px_rgba(15,23,42,0.10)] dark:shadow-none">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <span className="relative inline-block shrink-0" style={{width: "30px", height: "30px"}} aria-hidden="true">
                  <img src="/sinta/wayang.png" alt="" width="30" height="30" className="size-full rounded-full object-contain" />
                </span>
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-heading text-sm leading-tight text-brand-dark">
                  {"Artikel Sinta"}
                </h3>
                <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                  {"Jurnal terakreditasi"}
                </p>
              </div>
            </div>
          </a>
          <a className="" href="/dashboard/member/artikel-scopus">
            <div className="rounded-card bg-card shadow-soft flex h-full items-center gap-2 rounded-xl border-2 border-line-kuat p-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.06),0_3px_8px_rgba(15,23,42,0.08)] transition-all hover:-translate-y-px hover:border-brand-blue/40 hover:shadow-[0_2px_4px_rgba(15,23,42,0.08),0_6px_16px_rgba(15,23,42,0.10)] dark:shadow-none">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-success/10 text-success">
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
                  <circle cx="12" cy="12" r="12" fill="#d64f3f">
                  </circle>
                  <text x="12" y="12" fill="#fff" fontSize="12" fontWeight="700" textAnchor="middle" dominantBaseline="central" fontFamily="system-ui, sans-serif">
                    {"Q"}
                  </text>
                </svg>
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-heading text-sm leading-tight text-brand-dark">
                  {"Artikel Scopus"}
                </h3>
                <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                  {"Jurnal internasional"}
                </p>
              </div>
            </div>
          </a>
          <a className="" href="/dashboard/member/karil">
            <div className="rounded-card bg-card shadow-soft flex h-full items-center gap-2 rounded-xl border-2 border-line-kuat p-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.06),0_3px_8px_rgba(15,23,42,0.08)] transition-all hover:-translate-y-px hover:border-brand-blue/40 hover:shadow-[0_2px_4px_rgba(15,23,42,0.08),0_6px_16px_rgba(15,23,42,0.10)] dark:shadow-none">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-transparent dark:bg-white">
                <img src="/ut/logo.png" alt="" width="30" height="30" aria-hidden="true" className="shrink-0 object-contain" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-heading text-sm leading-tight text-brand-dark">
                  {"Karil UT"}
                </h3>
                <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                  {"Artikel Karya Ilmiah UT"}
                </p>
              </div>
            </div>
          </a>
        </div>
      </div>
      <a className="block" href="/dashboard/member/pedoman-kampus">
        <div className="rounded-card border-kotak border-line bg-card shadow-soft flex items-center gap-3 rounded-xl p-3 transition-colors hover:border-brand-blue/40">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-landmark size-[18px]">
              <line x1="3" x2="21" y1="22" y2="22">
              </line>
              <line x1="6" x2="6" y1="18" y2="11">
              </line>
              <line x1="10" x2="10" y1="18" y2="11">
              </line>
              <line x1="14" x2="14" y1="18" y2="11">
              </line>
              <line x1="18" x2="18" y1="18" y2="11">
              </line>
              <polygon points="12 2 20 7 4 7">
              </polygon>
            </svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-heading text-sm text-brand-dark">
              {"Pedoman Kampus"}
            </p>
            <p className="text-xs leading-snug text-muted-fg">
              {"Lihat struktur bab & format penulisan sesuai pedoman kampusmu, lalu buat proyek darinya."}
            </p>
          </div>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right size-4 shrink-0 text-muted-fg">
            <path d="M5 12h14">
            </path>
            <path d="m12 5 7 7-7 7">
            </path>
          </svg>
        </div>
      </a>
      <div className="rounded-card border-kotak border-line bg-card shadow-soft rounded-xl p-0">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
          <h2 className="font-heading text-[15px] text-brand-dark">
            {"Proyek terakhir"}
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
                  {"29 November 2026"}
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
    </div>
    </>
  );
}
