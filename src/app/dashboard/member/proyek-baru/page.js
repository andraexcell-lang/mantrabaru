// Halaman replika dari capture live: dashboard__member__proyek-baru
// Dibuat mengikuti docs/PANDUAN-REPLIKA.md (urutan class + simpul teks).
import ProyekBaruAksi from '@/components/ProyekBaruAksi';
export const dynamic = 'force-dynamic';
export const metadata = { title: "Proyek Baru | Mantra Riset" };

export default function Page() {
  return (
    <>
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-file-text size-5">
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z">
            </path>
            <path d="M14 2v4a2 2 0 0 0 2 2h4">
            </path>
            <path d="M10 9H8">
            </path>
            <path d="M16 13H8">
            </path>
            <path d="M16 17H8">
            </path>
          </svg>
        </span>
        <div>
          <h1 className="text-xl font-heading text-brand-dark">
            {"Buat Proyek Skripsi"}
          </h1>
          <p className="mt-0.5 text-sm text-muted-fg">
            {"Isi semua bagian di satu halaman. Isianmu langsung tampil di pratinjau sampul."}
          </p>
          <a className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:underline" href="/dashboard/member/pedoman-kampus">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-landmark size-3.5">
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
            {" Pakai pedoman kampusmu dari katalog"}
          </a>
        </div>
      </div>
      <form className="space-y-5">
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0 space-y-5">
            <div className="flex scroll-mt-24 items-center gap-3 px-1 pt-2">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-blue text-sm font-semibold text-white" aria-hidden="true">
                {"1"}
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-fg">
                  {"Bagian "}
                  {"1"}
                  {" dari 4"}
                </p>
                <h2 className="font-heading text-base text-brand-dark">
                  {"Judul & penelitian"}
                </h2>
              </div>
            </div>
            <div className="space-y-5">
              <div className="rounded-card border-kotak border-line bg-card shadow-soft p-5 scroll-mt-28 transition-shadow">
                <div className="flex flex-wrap items-start gap-3">
                  <span className="relative flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-file-text size-4" aria-hidden="true">
                      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z">
                      </path>
                      <path d="M14 2v4a2 2 0 0 0 2 2h4">
                      </path>
                      <path d="M10 9H8">
                      </path>
                      <path d="M16 13H8">
                      </path>
                      <path d="M16 17H8">
                      </path>
                    </svg>
                    <span className="absolute -bottom-1 -right-1 flex size-[18px] items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white ring-2 ring-card">
                      {"1"}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="flex flex-wrap items-center gap-2 font-heading text-sm text-brand-dark">
                      <label htmlFor="judul">
                        {"Judul penelitian"}
                      </label>
                    </h2>
                    <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                      {"Dipakai di sampul dan di seluruh naskah."}
                    </p>
                  </div>
                  <div className="basis-full pl-12 sm:basis-auto sm:pl-0">
                    <a className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:underline" href="/dashboard/member/brainstorming?return=core">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-help size-3.5">
                        <circle cx="12" cy="12" r="10">
                        </circle>
                        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3">
                        </path>
                        <path d="M12 17h.01">
                        </path>
                      </svg>
                      {" Belum punya judul?"}
                    </a>
                  </div>
                </div>
                <div className="mt-3">
                  <textarea className="flex min-h-[80px] w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2.5 text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 resize-none text-center text-base [field-sizing:content]" id="judul" rows="2" placeholder="Ketik judul atau gunakan Brainstorming Judul">
                  </textarea>
                </div>
              </div>
              <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-4 p-5">
                <div className="flex flex-wrap items-start gap-3">
                  <span className="relative flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-flask-conical size-4" aria-hidden="true">
                      <path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2">
                      </path>
                      <path d="M6.453 15h11.094">
                      </path>
                      <path d="M8.5 2h7">
                      </path>
                    </svg>
                    <span className="absolute -bottom-1 -right-1 flex size-[18px] items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white ring-2 ring-card">
                      {"2"}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="flex flex-wrap items-center gap-2 font-heading text-sm text-brand-dark">
                      {"Jenis & metode penelitian"}
                    </h2>
                    <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                      {"Metode menentukan susunan Bab III dan Bab IV."}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-brand-dark peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    {"Jenis penelitian"}
                  </label>
                  <div role="radiogroup" aria-label="Jenis penelitian" className="grid gap-2 sm:grid-cols-2">
                    <button type="button" role="radio" aria-checked="true" className="flex gap-2.5 rounded-lg border text-left transition-colors items-center px-3 py-2.5 border-brand-blue bg-brand-blue/5">
                      <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-brand-blue">
                        <span className="size-2 rounded-full bg-brand-blue">
                        </span>
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-tight text-brand-blue">
                          <span className="flex min-w-0 items-center gap-1">
                            {"Skripsi (S1)"}
                          </span>
                        </span>
                      </span>
                    </button>
                    <button type="button" role="radio" aria-checked="false" className="flex gap-2.5 rounded-lg border text-left transition-colors items-center px-3 py-2.5 border-line-kuat bg-card shadow-soft hover:border-brand-blue/50">
                      <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-line-kuat">
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-tight text-brand-dark">
                          <span className="flex min-w-0 items-center gap-1">
                            {"Tesis (S2)"}
                          </span>
                        </span>
                      </span>
                    </button>
                    <button type="button" role="radio" aria-checked="false" className="flex gap-2.5 rounded-lg border text-left transition-colors items-center px-3 py-2.5 border-line-kuat bg-card shadow-soft hover:border-brand-blue/50">
                      <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-line-kuat">
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-tight text-brand-dark">
                          <span className="flex min-w-0 items-center gap-1">
                            {"Disertasi (S3)"}
                          </span>
                        </span>
                      </span>
                    </button>
                    <button type="button" role="radio" aria-checked="false" className="flex gap-2.5 rounded-lg border text-left transition-colors items-center px-3 py-2.5 border-line-kuat bg-card shadow-soft hover:border-brand-blue/50">
                      <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-line-kuat">
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-tight text-brand-dark">
                          <span className="flex min-w-0 items-center gap-1">
                            {"Ubah Skripsi → Artikel"}
                          </span>
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-snug text-muted-fg">
                          {"Membuka formulir artikel"}
                        </span>
                      </span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right size-4 shrink-0 text-muted" aria-hidden="true">
                        <path d="M7 7h10v10">
                        </path>
                        <path d="M7 17 17 7">
                        </path>
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="space-y-2 rounded-lg scroll-mt-28 transition-shadow">
                  <label className="text-sm font-semibold text-brand-dark peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    {"Metode penelitian"}
                  </label>
                  <div role="radiogroup" aria-label="Metode penelitian" className="grid gap-2 sm:grid-cols-2">
                    <button type="button" role="radio" aria-checked="false" className="flex gap-2.5 rounded-lg border text-left transition-colors items-center px-3 py-2.5 border-line-kuat bg-card shadow-soft hover:border-brand-blue/50">
                      <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-line-kuat">
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-tight text-brand-dark">
                          {"Kualitatif"}
                        </span>
                      </span>
                    </button>
                    <button type="button" role="radio" aria-checked="false" className="flex gap-2.5 rounded-lg border text-left transition-colors items-center px-3 py-2.5 border-line-kuat bg-card shadow-soft hover:border-brand-blue/50">
                      <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-line-kuat">
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-tight text-brand-dark">
                          {"Kuantitatif"}
                        </span>
                      </span>
                    </button>
                    <button type="button" role="radio" aria-checked="false" className="flex gap-2.5 rounded-lg border text-left transition-colors items-center px-3 py-2.5 border-line-kuat bg-card shadow-soft hover:border-brand-blue/50">
                      <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-line-kuat">
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-tight text-brand-dark">
                          {"Kuantitatif — Data Sekunder"}
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-snug text-muted-fg">
                          {"BPS, deret waktu, arsip"}
                        </span>
                      </span>
                    </button>
                    <button type="button" role="radio" aria-checked="false" className="flex gap-2.5 rounded-lg border text-left transition-colors items-center px-3 py-2.5 border-line-kuat bg-card shadow-soft hover:border-brand-blue/50">
                      <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-line-kuat">
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-tight text-brand-dark">
                          {"Studi Pustaka"}
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-snug text-muted-fg">
                          {"Library Research"}
                        </span>
                      </span>
                    </button>
                    <button type="button" role="radio" aria-checked="false" className="flex gap-2.5 rounded-lg border text-left transition-colors items-center px-3 py-2.5 border-line-kuat bg-card shadow-soft hover:border-brand-blue/50">
                      <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-line-kuat">
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-tight text-brand-dark">
                          {"PTK"}
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-snug text-muted-fg">
                          {"Penelitian Tindakan Kelas"}
                        </span>
                      </span>
                    </button>
                    <button type="button" role="radio" aria-checked="false" className="flex gap-2.5 rounded-lg border text-left transition-colors items-center px-3 py-2.5 border-line-kuat bg-card shadow-soft hover:border-brand-blue/50">
                      <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-line-kuat">
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-tight text-brand-dark">
                          {"R&D"}
                        </span>
                      </span>
                    </button>
                    <button type="button" role="radio" aria-checked="false" className="flex gap-2.5 rounded-lg border text-left transition-colors items-center px-3 py-2.5 border-line-kuat bg-card shadow-soft hover:border-brand-blue/50">
                      <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-line-kuat">
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-tight text-brand-dark">
                          {"Mixed Method"}
                        </span>
                      </span>
                    </button>
                    <button type="button" role="radio" aria-checked="false" className="flex gap-2.5 rounded-lg border text-left transition-colors items-center px-3 py-2.5 border-line-kuat bg-card shadow-soft hover:border-brand-blue/50">
                      <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-line-kuat">
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-tight text-brand-dark">
                          {"Hukum Normatif"}
                        </span>
                      </span>
                    </button>
                    <button type="button" role="radio" aria-checked="false" className="flex gap-2.5 rounded-lg border text-left transition-colors items-center px-3 py-2.5 border-line-kuat bg-card shadow-soft hover:border-brand-blue/50">
                      <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-line-kuat">
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-tight text-brand-dark">
                          {"Hukum Empiris"}
                        </span>
                      </span>
                    </button>
                    <button type="button" role="radio" aria-checked="false" className="flex gap-2.5 rounded-lg border text-left transition-colors items-center px-3 py-2.5 border-line-kuat bg-card shadow-soft hover:border-brand-blue/50">
                      <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-line-kuat">
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-tight text-brand-dark">
                          {"Eksperimen / Rekayasa"}
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-snug text-muted-fg">
                          {"dataset, alat, laboratorium"}
                        </span>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
              <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-3 p-5">
                <div className="flex flex-wrap items-start gap-3">
                  <span className="relative flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-layers size-4" aria-hidden="true">
                      <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z">
                      </path>
                      <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12">
                      </path>
                      <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17">
                      </path>
                    </svg>
                    <span className="absolute -bottom-1 -right-1 flex size-[18px] items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white ring-2 ring-card">
                      {"3"}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="flex flex-wrap items-center gap-2 font-heading text-sm text-brand-dark">
                      {"Tahap pengerjaan"}
                    </h2>
                    <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                      {"Pilih sesuai kesiapan penelitianmu."}
                    </p>
                  </div>
                </div>
                <div role="radiogroup" aria-label="Tahap pengerjaan" className="grid gap-2 sm:grid-cols-3">
                  <button type="button" role="radio" aria-checked="false" className="flex gap-2.5 rounded-lg border text-left transition-colors items-start p-3 border-line-kuat bg-card shadow-soft hover:border-brand-blue/50">
                    <span className="flex size-4 shrink-0 items-center justify-center rounded-full border mt-0.5 border-line-kuat">
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold leading-tight text-brand-dark">
                        {"Pra-proposal (Bab I saja)"}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-muted-fg">
                        {"Untuk pengajuan judul. Latar belakang, rumusan, tujuan & manfaat sebagai bagian 1., 2., 3. — tanpa judul BAB I."}
                      </span>
                    </span>
                  </button>
                  <button type="button" role="radio" aria-checked="false" className="flex gap-2.5 rounded-lg border text-left transition-colors items-start p-3 border-line-kuat bg-card shadow-soft hover:border-brand-blue/50">
                    <span className="flex size-4 shrink-0 items-center justify-center rounded-full border mt-0.5 border-line-kuat">
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold leading-tight text-brand-dark">
                        {"Proposal (Bab I–III)"}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-muted-fg">
                        {"Untuk seminar proposal. Bab IV–V terkunci sampai penelitian selesai."}
                      </span>
                    </span>
                  </button>
                  <button type="button" role="radio" aria-checked="true" className="flex gap-2.5 rounded-lg border text-left transition-colors items-start p-3 border-brand-blue bg-brand-blue/5">
                    <span className="flex size-4 shrink-0 items-center justify-center rounded-full border mt-0.5 border-brand-blue">
                      <span className="size-2 rounded-full bg-brand-blue">
                      </span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold leading-tight text-brand-blue">
                        {"Skripsi Penuh (Bab I–V)"}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-muted-fg">
                        {"Data penelitian sudah tersedia dan siap dilanjutkan sampai Bab V."}
                      </span>
                    </span>
                  </button>
                </div>
                <p className="flex items-start gap-2 text-[11px] leading-snug text-muted-fg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-info mt-0.5 size-3.5 shrink-0 text-brand-blue" aria-hidden="true">
                    <circle cx="12" cy="12" r="10">
                    </circle>
                    <path d="M12 16v-4">
                    </path>
                    <path d="M12 8h.01">
                    </path>
                  </svg>
                  {"Tahap bisa diubah dari Studio. Bab I–III tetap tersimpan dan menjadi acuan Bab IV."}
                </p>
              </div>
              <div className="rounded-card border-kotak border-line bg-card shadow-soft p-0">
                <button type="button" aria-expanded="false" className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-fg">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sliders-horizontal size-4" aria-hidden="true">
                      <line x1="21" x2="14" y1="4" y2="4">
                      </line>
                      <line x1="10" x2="3" y1="4" y2="4">
                      </line>
                      <line x1="21" x2="12" y1="12" y2="12">
                      </line>
                      <line x1="8" x2="3" y1="12" y2="12">
                      </line>
                      <line x1="21" x2="16" y1="20" y2="20">
                      </line>
                      <line x1="12" x2="3" y1="20" y2="20">
                      </line>
                      <line x1="14" x2="14" y1="2" y2="6">
                      </line>
                      <line x1="8" x2="8" y1="10" y2="14">
                      </line>
                      <line x1="16" x2="16" y1="18" y2="22">
                      </line>
                    </svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-brand-dark">
                      {"Pengaturan lanjutan"}
                    </span>
                    <span className="mt-1 flex flex-wrap gap-1">
                      <span className="rounded-chip bg-secondary px-2 py-0.5 text-[11px] text-muted-fg">
                        {"Struktur bab baku Bab I–V"}
                      </span>
                      <span className="rounded-chip bg-secondary px-2 py-0.5 text-[11px] text-muted-fg">
                        {"Tanpa susunan bab kustom"}
                      </span>
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-brand-blue">
                    {"Ubah"}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down size-4" aria-hidden="true">
                      <path d="m6 9 6 6 6-6">
                      </path>
                    </svg>
                  </span>
                </button>
                <div className="hidden">
                  <div className="space-y-5">
                    <section className="space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-book-open size-4">
                            <path d="M12 7v14">
                            </path>
                            <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z">
                            </path>
                          </svg>
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="flex flex-wrap items-center gap-2 font-heading text-sm text-brand-dark">
                            {"Pedoman kampus"}
                            <span className="rounded-chip bg-secondary px-1.5 py-0.5 text-[10px] font-bold uppercase text-muted-fg">
                              {"Opsional"}
                            </span>
                          </h3>
                        </div>
                      </div>
                      <label className="flex cursor-pointer items-center gap-2 rounded-md border border-dashed border-line p-3 text-sm font-medium text-brand-dark hover:border-brand-blue/50 focus-within:ring-2 focus-within:ring-brand-blue">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-upload size-4 text-muted">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4">
                          </path>
                          <polyline points="17 8 12 3 7 8">
                          </polyline>
                          <line x1="12" x2="12" y1="3" y2="15">
                          </line>
                        </svg>
                        <span className="min-w-0 flex-1 truncate">
                          {"Pilih berkas pedoman (.pdf / .docx, maks 15MB)"}
                        </span>
                        <input type="file" accept=".pdf,.docx" className="sr-only" />
                      </label>
                    </section>
                    <section className="space-y-3 border-t border-line pt-5">
                      <div className="flex items-start gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-list-tree size-4">
                            <path d="M21 12h-8">
                            </path>
                            <path d="M21 6H8">
                            </path>
                            <path d="M21 18h-8">
                            </path>
                            <path d="M3 6v4c0 1.1.9 2 2 2h3">
                            </path>
                            <path d="M3 10v6c0 1.1.9 2 2 2h3">
                            </path>
                          </svg>
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="flex flex-wrap items-center gap-2 font-heading text-sm text-brand-dark">
                            {"Struktur bab kustom"}
                            <span className="rounded-chip bg-secondary px-1.5 py-0.5 text-[10px] font-bold uppercase text-muted-fg">
                              {"Opsional"}
                            </span>
                          </h3>
                          <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                            {"Atur bab, subbab, dan sub-subbab secara manual atau dengan bantuan AI. Jika tidak diaktifkan, sistem menggunakan struktur standar Bab I–V."}
                          </p>
                        </div>
                        <button type="button" role="switch" aria-checked="false" aria-label="Aktifkan struktur bab kustom" className="relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors disabled:opacity-50 bg-line-kuat">
                          <span className="absolute top-0.5 size-5 rounded-full bg-card shadow-sm transition-all left-0.5">
                          </span>
                        </button>
                      </div>
                      <div className="hidden">
                        <p className="text-[11px] text-muted-fg">
                          {"Sunting struktur di bawah. Perubahan jenis/metode akan menyetel ulang ke default."}
                        </p>
                        <div aria-busy="false">
                          <div className="space-y-2">
                            <div className="rounded-md border-kotak border-line-kuat">
                              <div className="flex w-full items-center gap-2 px-3 py-2">
                                <button type="button" title="Tutup" className="shrink-0 rounded p-0.5 text-brand-dark hover:text-brand-blue">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down size-4">
                                    <path d="m6 9 6 6 6-6">
                                    </path>
                                  </svg>
                                </button>
                                <span className="shrink-0 text-[11px] font-bold uppercase text-muted-fg">
                                  {"Bab "}
                                  {"1"}
                                </span>
                                <input className="flex w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 h-8 flex-1 text-sm font-semibold text-brand-dark" placeholder="Nama bab" defaultValue="Bab I Pendahuluan" />
                                <span className="shrink-0 text-[11px] text-muted-fg">
                                  {"7"}
                                  {" sub-bab"}
                                </span>
                              </div>
                              <div className="space-y-2 border-t border-line p-3">
                                <div className="rounded-md bg-secondary/30 p-2">
                                  <div className="flex items-center gap-2">
                                    <span title="Nomor sub-bab ini di naskah: 1.1" className="w-10 shrink-0 text-right text-xs font-semibold tabular-nums text-muted-fg">
                                      {"1.1"}
                                    </span>
                                    <input className="flex w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 h-8 flex-1 text-sm" placeholder="Nama sub-bab" defaultValue="Latar Belakang" />
                                    <button type="button" disabled title="Naikkan" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue disabled:opacity-30">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-up size-4">
                                        <path d="m18 15-6-6-6 6">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Turunkan" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue disabled:opacity-30">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down size-4">
                                        <path d="m6 9 6 6 6-6">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Tambah sub-sub-bab" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus size-4">
                                        <path d="M5 12h14">
                                        </path>
                                        <path d="M12 5v14">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Hapus sub-bab" className="shrink-0 rounded p-1 text-muted hover:text-danger">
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
                                  </div>
                                </div>
                                <div className="rounded-md bg-secondary/30 p-2">
                                  <div className="flex items-center gap-2">
                                    <span title="Nomor sub-bab ini di naskah: 1.2" className="w-10 shrink-0 text-right text-xs font-semibold tabular-nums text-muted-fg">
                                      {"1.2"}
                                    </span>
                                    <input className="flex w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 h-8 flex-1 text-sm" placeholder="Nama sub-bab" defaultValue="Identifikasi Masalah" />
                                    <button type="button" title="Naikkan" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue disabled:opacity-30">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-up size-4">
                                        <path d="m18 15-6-6-6 6">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Turunkan" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue disabled:opacity-30">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down size-4">
                                        <path d="m6 9 6 6 6-6">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Tambah sub-sub-bab" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus size-4">
                                        <path d="M5 12h14">
                                        </path>
                                        <path d="M12 5v14">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Hapus sub-bab" className="shrink-0 rounded p-1 text-muted hover:text-danger">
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
                                  </div>
                                </div>
                                <div className="rounded-md bg-secondary/30 p-2">
                                  <div className="flex items-center gap-2">
                                    <span title="Nomor sub-bab ini di naskah: 1.3" className="w-10 shrink-0 text-right text-xs font-semibold tabular-nums text-muted-fg">
                                      {"1.3"}
                                    </span>
                                    <input className="flex w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 h-8 flex-1 text-sm" placeholder="Nama sub-bab" defaultValue="Rumusan Masalah" />
                                    <button type="button" title="Naikkan" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue disabled:opacity-30">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-up size-4">
                                        <path d="m18 15-6-6-6 6">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Turunkan" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue disabled:opacity-30">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down size-4">
                                        <path d="m6 9 6 6 6-6">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Tambah sub-sub-bab" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus size-4">
                                        <path d="M5 12h14">
                                        </path>
                                        <path d="M12 5v14">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Hapus sub-bab" className="shrink-0 rounded p-1 text-muted hover:text-danger">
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
                                  </div>
                                </div>
                                <div className="rounded-md bg-secondary/30 p-2">
                                  <div className="flex items-center gap-2">
                                    <span title="Nomor sub-bab ini di naskah: 1.4" className="w-10 shrink-0 text-right text-xs font-semibold tabular-nums text-muted-fg">
                                      {"1.4"}
                                    </span>
                                    <input className="flex w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 h-8 flex-1 text-sm" placeholder="Nama sub-bab" defaultValue="Tujuan Penelitian" />
                                    <button type="button" title="Naikkan" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue disabled:opacity-30">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-up size-4">
                                        <path d="m18 15-6-6-6 6">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Turunkan" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue disabled:opacity-30">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down size-4">
                                        <path d="m6 9 6 6 6-6">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Tambah sub-sub-bab" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus size-4">
                                        <path d="M5 12h14">
                                        </path>
                                        <path d="M12 5v14">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Hapus sub-bab" className="shrink-0 rounded p-1 text-muted hover:text-danger">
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
                                  </div>
                                </div>
                                <div className="rounded-md bg-secondary/30 p-2">
                                  <div className="flex items-center gap-2">
                                    <span title="Nomor sub-bab ini di naskah: 1.5" className="w-10 shrink-0 text-right text-xs font-semibold tabular-nums text-muted-fg">
                                      {"1.5"}
                                    </span>
                                    <input className="flex w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 h-8 flex-1 text-sm" placeholder="Nama sub-bab" defaultValue="Manfaat Penelitian" />
                                    <button type="button" title="Naikkan" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue disabled:opacity-30">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-up size-4">
                                        <path d="m18 15-6-6-6 6">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Turunkan" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue disabled:opacity-30">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down size-4">
                                        <path d="m6 9 6 6 6-6">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Tambah sub-sub-bab" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus size-4">
                                        <path d="M5 12h14">
                                        </path>
                                        <path d="M12 5v14">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Hapus sub-bab" className="shrink-0 rounded p-1 text-muted hover:text-danger">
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
                                  </div>
                                </div>
                                <div className="rounded-md bg-secondary/30 p-2">
                                  <div className="flex items-center gap-2">
                                    <span title="Nomor sub-bab ini di naskah: 1.6" className="w-10 shrink-0 text-right text-xs font-semibold tabular-nums text-muted-fg">
                                      {"1.6"}
                                    </span>
                                    <input className="flex w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 h-8 flex-1 text-sm" placeholder="Nama sub-bab" defaultValue="Batasan Masalah" />
                                    <button type="button" title="Naikkan" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue disabled:opacity-30">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-up size-4">
                                        <path d="m18 15-6-6-6 6">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Turunkan" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue disabled:opacity-30">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down size-4">
                                        <path d="m6 9 6 6 6-6">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Tambah sub-sub-bab" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus size-4">
                                        <path d="M5 12h14">
                                        </path>
                                        <path d="M12 5v14">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Hapus sub-bab" className="shrink-0 rounded p-1 text-muted hover:text-danger">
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
                                  </div>
                                </div>
                                <div className="rounded-md bg-secondary/30 p-2">
                                  <div className="flex items-center gap-2">
                                    <span title="Nomor sub-bab ini di naskah: 1.7" className="w-10 shrink-0 text-right text-xs font-semibold tabular-nums text-muted-fg">
                                      {"1.7"}
                                    </span>
                                    <input className="flex w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 h-8 flex-1 text-sm" placeholder="Nama sub-bab" defaultValue="Sistematika Penulisan" />
                                    <button type="button" title="Naikkan" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue disabled:opacity-30">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-up size-4">
                                        <path d="m18 15-6-6-6 6">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" disabled title="Turunkan" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue disabled:opacity-30">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down size-4">
                                        <path d="m6 9 6 6 6-6">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Tambah sub-sub-bab" className="shrink-0 rounded p-1 text-muted hover:text-brand-blue">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus size-4">
                                        <path d="M5 12h14">
                                        </path>
                                        <path d="M12 5v14">
                                        </path>
                                      </svg>
                                    </button>
                                    <button type="button" title="Hapus sub-bab" className="shrink-0 rounded p-1 text-muted hover:text-danger">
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
                                  </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-4">
                                  <button type="button" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:underline">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus size-3.5">
                                      <path d="M5 12h14">
                                      </path>
                                      <path d="M12 5v14">
                                      </path>
                                    </svg>
                                    {" Tambah sub-bab"}
                                  </button>
                                  <button type="button" className="inline-flex items-center gap-1 text-xs font-semibold text-ai hover:underline disabled:opacity-50">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-wand-sparkles size-3.5">
                                      <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72">
                                      </path>
                                      <path d="m14 7 3 3">
                                      </path>
                                      <path d="M5 6v4">
                                      </path>
                                      <path d="M19 14v4">
                                      </path>
                                      <path d="M10 2v2">
                                      </path>
                                      <path d="M7 8H3">
                                      </path>
                                      <path d="M21 16h-4">
                                      </path>
                                      <path d="M11 3H9">
                                      </path>
                                    </svg>
                                    {" Sarankan AI"}
                                  </button>
                                  <button type="button" className="inline-flex items-center gap-1 text-xs font-semibold text-muted hover:text-brand-dark">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-rotate-ccw size-3.5">
                                      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8">
                                      </path>
                                      <path d="M3 3v5h5">
                                      </path>
                                    </svg>
                                    {" Reset bab ini"}
                                  </button>
                                </div>
                              </div>
                            </div>
                            <div className="rounded-md border-kotak border-line-kuat">
                              <div className="flex w-full items-center gap-2 px-3 py-2">
                                <button type="button" title="Buka" className="shrink-0 rounded p-0.5 text-brand-dark hover:text-brand-blue">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right size-4">
                                    <path d="m9 18 6-6-6-6">
                                    </path>
                                  </svg>
                                </button>
                                <span className="shrink-0 text-[11px] font-bold uppercase text-muted-fg">
                                  {"Bab "}
                                  {"2"}
                                </span>
                                <input className="flex w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 h-8 flex-1 text-sm font-semibold text-brand-dark" placeholder="Nama bab" defaultValue="Bab II Tinjauan Pustaka" />
                                <span className="shrink-0 text-[11px] text-muted-fg">
                                  {"6"}
                                  {" sub-bab"}
                                </span>
                              </div>
                            </div>
                            <div className="rounded-md border-kotak border-line-kuat">
                              <div className="flex w-full items-center gap-2 px-3 py-2">
                                <button type="button" title="Buka" className="shrink-0 rounded p-0.5 text-brand-dark hover:text-brand-blue">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right size-4">
                                    <path d="m9 18 6-6-6-6">
                                    </path>
                                  </svg>
                                </button>
                                <span className="shrink-0 text-[11px] font-bold uppercase text-muted-fg">
                                  {"Bab "}
                                  {"3"}
                                </span>
                                <input className="flex w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 h-8 flex-1 text-sm font-semibold text-brand-dark" placeholder="Nama bab" defaultValue="Bab III Metodologi" />
                                <span className="shrink-0 text-[11px] text-muted-fg">
                                  {"6"}
                                  {" sub-bab"}
                                </span>
                              </div>
                            </div>
                            <div className="rounded-md border-kotak border-line-kuat">
                              <div className="flex w-full items-center gap-2 px-3 py-2">
                                <button type="button" title="Buka" className="shrink-0 rounded p-0.5 text-brand-dark hover:text-brand-blue">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right size-4">
                                    <path d="m9 18 6-6-6-6">
                                    </path>
                                  </svg>
                                </button>
                                <span className="shrink-0 text-[11px] font-bold uppercase text-muted-fg">
                                  {"Bab "}
                                  {"4"}
                                </span>
                                <input className="flex w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 h-8 flex-1 text-sm font-semibold text-brand-dark" placeholder="Nama bab" defaultValue="Bab IV Hasil Penelitian dan Pembahasan" />
                                <span className="shrink-0 text-[11px] text-muted-fg">
                                  {"4"}
                                  {" sub-bab"}
                                </span>
                              </div>
                            </div>
                            <div className="rounded-md border-kotak border-line-kuat">
                              <div className="flex w-full items-center gap-2 px-3 py-2">
                                <button type="button" title="Buka" className="shrink-0 rounded p-0.5 text-brand-dark hover:text-brand-blue">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right size-4">
                                    <path d="m9 18 6-6-6-6">
                                    </path>
                                  </svg>
                                </button>
                                <span className="shrink-0 text-[11px] font-bold uppercase text-muted-fg">
                                  {"Bab "}
                                  {"5"}
                                </span>
                                <input className="flex w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 h-8 flex-1 text-sm font-semibold text-brand-dark" placeholder="Nama bab" defaultValue="Bab V Penutup" />
                                <span className="shrink-0 text-[11px] text-muted-fg">
                                  {"2"}
                                  {" sub-bab"}
                                </span>
                              </div>
                            </div>
                            <button type="button" className="flex w-full items-center justify-center gap-1.5 rounded-md border border-dashed border-brand-blue/50 py-2.5 text-sm font-semibold text-brand-blue hover:bg-brand-blue/5">
                              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus size-4">
                                <path d="M5 12h14">
                                </path>
                                <path d="M12 5v14">
                                </path>
                              </svg>
                              {" Tambah Bab (mis. Bab 6 / 7)"}
                            </button>
                          </div>
                        </div>
                      </div>
                    </section>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex scroll-mt-24 items-center gap-3 px-1 pt-2">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-blue text-sm font-semibold text-white" aria-hidden="true">
                {"2"}
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-fg">
                  {"Bagian "}
                  {"2"}
                  {" dari 4"}
                </p>
                <h2 className="font-heading text-base text-brand-dark">
                  {"Identitas & kampus"}
                </h2>
              </div>
            </div>
            <div className="space-y-5">
              <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-4 p-5">
                <div className="flex flex-wrap items-start gap-3">
                  <span className="relative flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user-round size-4" aria-hidden="true">
                      <circle cx="12" cy="8" r="5">
                      </circle>
                      <path d="M20 21a8 8 0 0 0-16 0">
                      </path>
                    </svg>
                    <span className="absolute -bottom-1 -right-1 flex size-[18px] items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white ring-2 ring-card">
                      {"1"}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="flex flex-wrap items-center gap-2 font-heading text-sm text-brand-dark">
                      {"Identitas mahasiswa"}
                    </h2>
                    <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                      {"Tercetak di halaman sampul."}
                    </p>
                  </div>
                  <div className="basis-full pl-12 sm:basis-auto sm:pl-0">
                    <button type="button" className="inline-flex h-8 items-center gap-1.5 rounded-full border border-brand-blue/30 bg-brand-blue/5 px-3 text-xs font-semibold text-brand-blue transition-colors hover:bg-brand-blue/10">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-history size-3.5" aria-hidden="true">
                        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8">
                        </path>
                        <path d="M3 3v5h5">
                        </path>
                        <path d="M12 7v5l4 2">
                        </path>
                      </svg>
                      {"Pakai data proyek terakhir"}
                    </button>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-brand-dark peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="nama">
                      {"Nama lengkap"}
                    </label>
                    <input className="flex h-11 w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 text-sm text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 scroll-mt-28" id="nama" placeholder="Nama lengkap" defaultValue="dedi busro5" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-brand-dark peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="nim">
                      {"NIM"}
                    </label>
                    <input className="flex h-11 w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 text-sm text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 scroll-mt-28" id="nim" placeholder="Nomor Induk Mahasiswa" defaultValue="" />
                  </div>
                </div>
              </div>
              <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-4 p-5">
                <div className="flex flex-wrap items-start gap-3">
                  <span className="relative flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-building2 size-4" aria-hidden="true">
                      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z">
                      </path>
                      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2">
                      </path>
                      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2">
                      </path>
                      <path d="M10 6h4">
                      </path>
                      <path d="M10 10h4">
                      </path>
                      <path d="M10 14h4">
                      </path>
                      <path d="M10 18h4">
                      </path>
                    </svg>
                    <span className="absolute -bottom-1 -right-1 flex size-[18px] items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white ring-2 ring-card">
                      {"2"}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="flex flex-wrap items-center gap-2 font-heading text-sm text-brand-dark">
                      {"Kampus & logo"}
                    </h2>
                    <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                      {"Ditulis dengan huruf kapital di sampul."}
                    </p>
                  </div>
                </div>
                <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_188px]">
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-sm font-semibold text-brand-dark peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="kampus">
                        {"Nama kampus"}
                      </label>
                      <input className="flex h-11 w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 text-sm text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 scroll-mt-28" id="kampus" placeholder="Universitas" defaultValue="NAMA UNIVERSITAS - MOHON DIGANTI" />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-brand-dark peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="jur">
                          {"Jurusan / Program studi"}
                        </label>
                        <input className="flex h-11 w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 text-sm text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 scroll-mt-28" id="jur" placeholder="Program studi" defaultValue="NAMA PROGRAM STUDI - MOHON DIGANTI" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-brand-dark peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="fak">
                          {"Fakultas"}
                        </label>
                        <input className="flex h-11 w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 text-sm text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50" id="fak" placeholder="Masukkan nama fakultas" defaultValue="" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1.5 rounded-lg scroll-mt-28 transition-shadow">
                    <label className="text-sm font-semibold text-brand-dark peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      {"Logo kampus"}
                    </label>
                    <label className="flex cursor-pointer flex-col items-center gap-1.5 rounded-lg border border-dashed border-line-kuat bg-card p-4 text-center hover:border-brand-blue/60 focus-within:ring-2 focus-within:ring-brand-blue">
                      <span className="flex size-10 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-image size-5">
                          <rect width="18" height="18" x="3" y="3" rx="2" ry="2">
                          </rect>
                          <circle cx="9" cy="9" r="2">
                          </circle>
                          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21">
                          </path>
                        </svg>
                      </span>
                      <span className="text-sm font-semibold text-brand-dark">
                        {"Unggah logo"}
                      </span>
                      <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="sr-only" />
                    </label>
                    <p className="text-[11px] text-muted-fg">
                      {"PNG/JPG, maksimal 2 MB"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex scroll-mt-24 items-center gap-3 px-1 pt-2">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-blue text-sm font-semibold text-white" aria-hidden="true">
                {"3"}
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-fg">
                  {"Bagian "}
                  {"3"}
                  {" dari 4"}
                </p>
                <h2 className="font-heading text-base text-brand-dark">
                  {"Referensi & sitasi"}
                </h2>
              </div>
            </div>
            <div className="space-y-5">
              <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-3 p-5">
                <div className="flex flex-wrap items-start gap-3">
                  <span className="relative flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-quote size-4" aria-hidden="true">
                      <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z">
                      </path>
                      <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z">
                      </path>
                    </svg>
                    <span className="absolute -bottom-1 -right-1 flex size-[18px] items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white ring-2 ring-card">
                      {"1"}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="flex flex-wrap items-center gap-2 font-heading text-sm text-brand-dark">
                      {"Gaya sitasi"}
                    </h2>
                    <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                      {"Ikuti gaya yang diminta kampus atau pembimbingmu."}
                    </p>
                  </div>
                </div>
                <div role="radiogroup" aria-label="Gaya sitasi" className="flex flex-wrap gap-2">
                  <button type="button" role="radio" aria-checked="true" className="inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] transition-colors border-brand-blue bg-brand-blue/5 font-semibold text-brand-blue">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check size-3.5" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5">
                      </path>
                    </svg>
                    {"APA 7th"}
                  </button>
                  <button type="button" role="radio" aria-checked="false" className="inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-medium transition-colors border-line-kuat bg-card text-brand-dark shadow-soft hover:border-brand-blue/50">
                    {"Harvard"}
                  </button>
                  <button type="button" role="radio" aria-checked="false" className="inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-medium transition-colors border-line-kuat bg-card text-brand-dark shadow-soft hover:border-brand-blue/50">
                    {"IEEE"}
                  </button>
                  <button type="button" role="radio" aria-checked="false" className="inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-medium transition-colors border-line-kuat bg-card text-brand-dark shadow-soft hover:border-brand-blue/50">
                    {"Vancouver"}
                  </button>
                  <button type="button" role="radio" aria-checked="false" className="inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-medium transition-colors border-line-kuat bg-card text-brand-dark shadow-soft hover:border-brand-blue/50">
                    {"MLA 9th"}
                  </button>
                  <button type="button" role="radio" aria-checked="false" className="inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-medium transition-colors border-line-kuat bg-card text-brand-dark shadow-soft hover:border-brand-blue/50">
                    {"Chicago"}
                  </button>
                  <button type="button" role="radio" aria-checked="false" className="inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-medium transition-colors border-line-kuat bg-card text-brand-dark shadow-soft hover:border-brand-blue/50">
                    {"Chicago Fullnote (Footnote)"}
                  </button>
                  <button type="button" role="radio" aria-checked="false" className="inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-medium transition-colors border-line-kuat bg-card text-brand-dark shadow-soft hover:border-brand-blue/50">
                    {"Turabian (Footnote)"}
                  </button>
                </div>
              </div>
              <div className="rounded-card border-kotak shadow-soft space-y-3 border-brand-blue/20 bg-brand-blue/[0.04] p-5">
                <div className="flex flex-wrap items-start gap-3">
                  <span className="relative flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-database size-4" aria-hidden="true">
                      <ellipse cx="12" cy="5" rx="9" ry="3">
                      </ellipse>
                      <path d="M3 5V19A9 3 0 0 0 21 19V5">
                      </path>
                      <path d="M3 12A9 3 0 0 0 21 12">
                      </path>
                    </svg>
                    <span className="absolute -bottom-1 -right-1 flex size-[18px] items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white ring-2 ring-card">
                      {"2"}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="flex flex-wrap items-center gap-2 font-heading text-sm text-brand-dark">
                      {"Data awal penelitian"}
                      <span className="rounded-chip bg-secondary px-1.5 py-0.5 text-[10px] font-bold uppercase text-muted-fg">
                        {"Opsional"}
                      </span>
                    </h2>
                    <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                      {"Angka atau hasil observasi awal untuk latar belakang Bab I."}
                    </p>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_176px]">
                  <textarea className="flex w-full rounded-lg border border-line-kuat px-3.5 py-2.5 text-sm text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 min-h-[96px] bg-card" placeholder="Contoh: Di SMAN 1 X, 62% siswa belum memanfaatkan e-library; rata-rata skor literasi digital 48/100 (survei 2024).">
                  </textarea>
                  <div className="space-y-1.5">
                    <label className="flex h-full min-h-[96px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-brand-blue/30 bg-card/60 p-3 text-center hover:border-brand-blue/60 focus-within:ring-2 focus-within:ring-brand-blue scroll-mt-28 transition-shadow">
                      <span className="flex size-8 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-upload size-4">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4">
                          </path>
                          <polyline points="17 8 12 3 7 8">
                          </polyline>
                          <line x1="12" x2="12" y1="3" y2="15">
                          </line>
                        </svg>
                      </span>
                      <span className="min-w-0 max-w-full truncate text-xs font-semibold text-brand-dark">
                        {"Unggah file pendukung"}
                      </span>
                      <span className="text-[11px] text-muted-fg">
                        {"PDF/DOCX · maks 10 MB"}
                      </span>
                      <input type="file" accept=".pdf,.docx" className="sr-only" />
                    </label>
                  </div>
                </div>
              </div>
              <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-3 p-5">
                <div className="flex flex-wrap items-start gap-3">
                  <span className="relative flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-book-open size-4" aria-hidden="true">
                      <path d="M12 7v14">
                      </path>
                      <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z">
                      </path>
                    </svg>
                    <span className="absolute -bottom-1 -right-1 flex size-[18px] items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white ring-2 ring-card">
                      {"3"}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="flex flex-wrap items-center gap-2 font-heading text-sm text-brand-dark">
                      {"Unggah artikel atau buku"}
                      <span className="rounded-chip bg-secondary px-1.5 py-0.5 text-[10px] font-bold uppercase text-muted-fg">
                        {"Opsional"}
                      </span>
                    </h2>
                    <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                      {"Arahan pembimbing atau jurnal pilihanmu — dipakai di bagian yang relevan."}
                    </p>
                  </div>
                  <div className="basis-full pl-12 sm:basis-auto sm:pl-0">
                    <span className="shrink-0 rounded-chip bg-secondary px-2.5 py-1 text-[11px] font-semibold text-muted-fg">
                      {"0"}
                      {"/"}
                      {"20"}
                      {" sumber"}
                    </span>
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="rounded-lg border-kotak border-brand-blue/30 bg-brand-blue/5 p-3 text-xs leading-relaxed text-brand-dark">
                    {"Untuk sumber yang "}
                    <b>
                      {"wajib kamu pakai"}
                    </b>
                    {" — arahan pembimbing, buku teori, atau jurnal berlangganan yang tak muncul di pencarian. Sistem membaca identitasnya, lalu "}
                    <b>
                      {"kamu periksa dulu"}
                    </b>
                    {" sebelum disimpan. Sumber ini ikut masuk Daftar Pustaka bila benar-benar disitasi."}
                  </p>
                  <div>
                    <input type="file" className="flex h-11 w-full rounded-lg border border-line-kuat px-3.5 py-2 text-sm text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer bg-card file:mr-3 file:rounded-md file:border-0 file:bg-brand-blue/10 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-brand-blue" accept=".pdf" />
                    <p className="mt-1 text-[11px] text-muted">
                      {"Maks 15MB. PDF hasil scan tak bisa dibaca otomatis."}
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-card border-kotak border-line bg-card shadow-soft p-0">
                <button type="button" aria-expanded="false" className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-fg">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sliders-horizontal size-4" aria-hidden="true">
                      <line x1="21" x2="14" y1="4" y2="4">
                      </line>
                      <line x1="10" x2="3" y1="4" y2="4">
                      </line>
                      <line x1="21" x2="12" y1="12" y2="12">
                      </line>
                      <line x1="8" x2="3" y1="12" y2="12">
                      </line>
                      <line x1="21" x2="16" y1="20" y2="20">
                      </line>
                      <line x1="12" x2="3" y1="20" y2="20">
                      </line>
                      <line x1="14" x2="14" y1="2" y2="6">
                      </line>
                      <line x1="8" x2="8" y1="10" y2="14">
                      </line>
                      <line x1="16" x2="16" y1="18" y2="22">
                      </line>
                    </svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-brand-dark">
                      {"Pengaturan lanjutan"}
                    </span>
                    <span className="mt-1 flex flex-wrap gap-1">
                      <span className="rounded-chip bg-secondary px-2 py-0.5 text-[11px] text-muted-fg">
                        {"Semua tahun terbit"}
                      </span>
                      <span className="rounded-chip bg-secondary px-2 py-0.5 text-[11px] text-muted-fg">
                        {"Indonesia + Internasional"}
                      </span>
                      <span className="rounded-chip bg-secondary px-2 py-0.5 text-[11px] text-muted-fg">
                        {"Sumber umum"}
                      </span>
                      <span className="rounded-chip bg-secondary px-2 py-0.5 text-[11px] text-muted-fg">
                        {"Bahasa Indonesia"}
                      </span>
                      <span className="rounded-chip bg-secondary px-2 py-0.5 text-[11px] text-muted-fg">
                        {"Cari data fenomena: ya"}
                      </span>
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-brand-blue">
                    {"Ubah"}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down size-4" aria-hidden="true">
                      <path d="m6 9 6 6 6-6">
                      </path>
                    </svg>
                  </span>
                </button>
                <div className="hidden">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
                      {"Referensi"}
                    </p>
                    <div className="mt-2 grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-brand-dark peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                          {"Tahun terbit minimum"}
                        </label>
                        <div className="relative w-full min-w-0">
                          <select className="h-11 w-full min-w-0 cursor-pointer truncate appearance-none rounded-lg border border-line-kuat bg-card pl-3.5 pr-10 text-sm text-brand-dark transition-[border-color,box-shadow] hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 disabled:cursor-not-allowed disabled:opacity-50" defaultValue="">
                            <option value="">
                              {"Semua tahun"}
                            </option>
                            <option value="2026">
                              {"2026"}
                            </option>
                            <option value="2025">
                              {"2025"}
                            </option>
                            <option value="2024">
                              {"2024"}
                            </option>
                            <option value="2023">
                              {"2023"}
                            </option>
                            <option value="2022">
                              {"2022"}
                            </option>
                            <option value="2021">
                              {"2021"}
                            </option>
                            <option value="2020">
                              {"2020"}
                            </option>
                            <option value="2019">
                              {"2019"}
                            </option>
                            <option value="2018">
                              {"2018"}
                            </option>
                            <option value="2017">
                              {"2017"}
                            </option>
                            <option value="2016">
                              {"2016"}
                            </option>
                            <option value="2015">
                              {"2015"}
                            </option>
                            <option value="2014">
                              {"2014"}
                            </option>
                            <option value="2013">
                              {"2013"}
                            </option>
                            <option value="2012">
                              {"2012"}
                            </option>
                            <option value="2011">
                              {"2011"}
                            </option>
                            <option value="2010">
                              {"2010"}
                            </option>
                            <option value="2009">
                              {"2009"}
                            </option>
                            <option value="2008">
                              {"2008"}
                            </option>
                            <option value="2007">
                              {"2007"}
                            </option>
                            <option value="2006">
                              {"2006"}
                            </option>
                          </select>
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-fg">
                            <path d="m6 9 6 6 6-6">
                            </path>
                          </svg>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-brand-dark peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                          {"Asal referensi"}
                        </label>
                        <div className="relative w-full min-w-0">
                          <select className="h-11 w-full min-w-0 cursor-pointer truncate appearance-none rounded-lg border border-line-kuat bg-card pl-3.5 pr-10 text-sm text-brand-dark transition-[border-color,box-shadow] hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 disabled:cursor-not-allowed disabled:opacity-50" defaultValue="all">
                            <option value="all">
                              {"Indonesia + Internasional"}
                            </option>
                            <option value="id">
                              {"Utama Indonesia"}
                            </option>
                            <option value="en">
                              {"Utama Internasional"}
                            </option>
                          </select>
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-fg">
                            <path d="m6 9 6 6 6-6">
                            </path>
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4">
                      <p className="text-sm font-semibold text-brand-dark">
                        {"Sumber referensi"}
                      </p>
                      <div className="mt-2 grid gap-2 sm:grid-cols-3">
                        <button type="button" role="checkbox" aria-checked="true" className="flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors border-brand-blue bg-brand-blue/5">
                          <span className="flex size-4 shrink-0 items-center justify-center rounded border border-brand-blue bg-brand-blue">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check size-2.5 text-white">
                              <path d="M20 6 9 17l-5-5">
                              </path>
                            </svg>
                          </span>
                          <span className="text-sm font-semibold text-brand-blue">
                            {"Umum"}
                          </span>
                        </button>
                        <button type="button" role="checkbox" aria-checked="false" className="flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors border-line-kuat bg-card shadow-soft hover:border-brand-blue/50">
                          <span className="flex size-4 shrink-0 items-center justify-center rounded border border-line-kuat">
                          </span>
                          <span className="text-sm font-semibold text-brand-dark">
                            {"Terindeks Sinta"}
                          </span>
                        </button>
                        <button type="button" role="checkbox" aria-checked="false" className="flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors border-line-kuat bg-card shadow-soft hover:border-brand-blue/50">
                          <span className="flex size-4 shrink-0 items-center justify-center rounded border border-line-kuat">
                          </span>
                          <span className="text-sm font-semibold text-brand-dark">
                            {"Terindeks Scopus"}
                          </span>
                        </button>
                      </div>
                      <p className="mt-2 text-[11px] text-muted-fg">
                        {"Umum: referensi dari sumber mana pun (default)."}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-line pt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
                      {"Penulisan"}
                    </p>
                    <div className="mt-2 grid items-start gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-brand-dark peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                          {"Bahasa penulisan"}
                        </label>
                        <div className="relative w-full min-w-0">
                          <select className="h-11 w-full min-w-0 cursor-pointer truncate appearance-none rounded-lg border border-line-kuat bg-card pl-3.5 pr-10 text-sm text-brand-dark transition-[border-color,box-shadow] hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 disabled:cursor-not-allowed disabled:opacity-50" defaultValue="id">
                            <option value="id">
                              {"Indonesia"}
                            </option>
                            <option value="en">
                              {"Inggris (English)"}
                            </option>
                            <option value="ms">
                              {"Melayu"}
                            </option>
                            <option value="es">
                              {"Spanyol (Español)"}
                            </option>
                            <option value="fr">
                              {"Prancis (Français)"}
                            </option>
                            <option value="zh">
                              {"Mandarin (中文)"}
                            </option>
                            <option value="hi">
                              {"Hindi (हिन्दी)"}
                            </option>
                            <option value="ar">
                              {"Arab (العربية)"}
                            </option>
                          </select>
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-fg">
                            <path d="m6 9 6 6 6-6">
                            </path>
                          </svg>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 rounded-lg border border-brand-blue/20 bg-brand-blue/[0.06] p-3 sm:mt-[26px]">
                        <span className="min-w-0 flex-1 text-xs leading-snug text-brand-dark">
                          <b>
                            {"Cari data fenomena di internet"}
                          </b>
                          <span className="mt-0.5 block text-muted-fg">
                            {"Statistik resmi terbaru masuk ke latar belakang Bab I, lengkap dengan sumbernya — berupa tabel fenomena bila datanya berderet. Matikan bila topikmu sangat lokal."}
                          </span>
                        </span>
                        <button type="button" role="switch" aria-checked="true" aria-label="Cari data fenomena di internet" className="relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors bg-brand-blue">
                          <span className="absolute top-0.5 size-5 rounded-full bg-card shadow-sm transition-all left-[22px]">
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button type="button" className="inline-flex items-center gap-1 text-xs font-semibold text-muted-fg hover:text-brand-dark">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-rotate-ccw size-3.5" aria-hidden="true">
                        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8">
                        </path>
                        <path d="M3 3v5h5">
                        </path>
                      </svg>
                      {"Kembalikan ke bawaan"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex scroll-mt-24 items-center gap-3 px-1 pt-2">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-blue text-sm font-semibold text-white" aria-hidden="true">
                {"4"}
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-fg">
                  {"Bagian "}
                  {"4"}
                  {" dari 4"}
                </p>
                <h2 className="font-heading text-base text-brand-dark">
                  {"Tinjau & buat"}
                </h2>
              </div>
            </div>
            <div className="space-y-5">
              <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-3 p-5">
                <div className="flex flex-wrap items-start gap-3">
                  <span className="relative flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clipboard-check size-4" aria-hidden="true">
                      <rect width="8" height="4" x="8" y="2" rx="1" ry="1">
                      </rect>
                      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2">
                      </path>
                      <path d="m9 14 2 2 4-4">
                      </path>
                    </svg>
                    <span className="absolute -bottom-1 -right-1 flex size-[18px] items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white ring-2 ring-card">
                      {"1"}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="flex flex-wrap items-center gap-2 font-heading text-sm text-brand-dark">
                      {"Ringkasan pilihanmu"}
                    </h2>
                    <p className="mt-0.5 text-xs leading-snug text-muted-fg">
                      {"Periksa sekali lagi sebelum proyek dibuat."}
                    </p>
                  </div>
                </div>
                <section className="rounded-lg border border-line p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-brand-dark">
                      <span className="flex size-5 items-center justify-center rounded-full bg-brand-blue/10 text-[11px] font-bold text-brand-blue">
                        {"1"}
                      </span>
                      {"Judul & penelitian"}
                    </h3>
                    <button type="button" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:underline" aria-label="Ubah Judul &amp; penelitian">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pencil size-3" aria-hidden="true">
                        <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z">
                        </path>
                        <path d="m15 5 4 4">
                        </path>
                      </svg>
                      {"ubah"}
                    </button>
                  </div>
                  <dl className="mt-3 grid gap-x-6 gap-y-2 text-xs sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <dt className="text-muted-fg">
                        {"Judul"}
                      </dt>
                      <dd className="mt-0.5 font-medium leading-relaxed text-muted">
                        {"Belum diisi"}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-28 shrink-0 text-muted-fg">
                        {"Jenis"}
                      </dt>
                      <dd className="min-w-0 font-medium text-brand-dark">
                        {"Skripsi (S1)"}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-28 shrink-0 text-muted-fg">
                        {"Metode"}
                      </dt>
                      <dd className="min-w-0 font-medium text-muted">
                        {"Belum dipilih"}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-28 shrink-0 text-muted-fg">
                        {"Tahap"}
                      </dt>
                      <dd className="min-w-0 font-medium text-brand-dark">
                        {"Skripsi Penuh (Bab I–V)"}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-28 shrink-0 text-muted-fg">
                        {"Struktur bab"}
                      </dt>
                      <dd className="min-w-0 font-medium text-brand-dark">
                        {"Baku"}
                      </dd>
                    </div>
                  </dl>
                </section>
                <section className="rounded-lg border border-line p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-brand-dark">
                      <span className="flex size-5 items-center justify-center rounded-full bg-brand-blue/10 text-[11px] font-bold text-brand-blue">
                        {"2"}
                      </span>
                      {"Identitas & kampus"}
                    </h3>
                    <button type="button" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:underline" aria-label="Ubah Identitas &amp; kampus">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pencil size-3" aria-hidden="true">
                        <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z">
                        </path>
                        <path d="m15 5 4 4">
                        </path>
                      </svg>
                      {"ubah"}
                    </button>
                  </div>
                  <dl className="mt-3 grid gap-x-6 gap-y-2 text-xs sm:grid-cols-2">
                    <div className="flex gap-2">
                      <dt className="w-28 shrink-0 text-muted-fg">
                        {"Nama"}
                      </dt>
                      <dd className="min-w-0 font-medium text-brand-dark">
                        {"dedi busro5"}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-28 shrink-0 text-muted-fg">
                        {"NIM"}
                      </dt>
                      <dd className="min-w-0 font-medium text-muted">
                        {"Belum diisi"}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-28 shrink-0 text-muted-fg">
                        {"Kampus"}
                      </dt>
                      <dd className="min-w-0 font-medium text-brand-dark">
                        {"NAMA UNIVERSITAS - MOHON DIGANTI"}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-28 shrink-0 text-muted-fg">
                        {"Program studi"}
                      </dt>
                      <dd className="min-w-0 font-medium text-brand-dark">
                        {"NAMA PROGRAM STUDI - MOHON DIGANTI"}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-28 shrink-0 text-muted-fg">
                        {"Fakultas"}
                      </dt>
                      <dd className="min-w-0 font-medium text-muted">
                        {"Tidak diisi"}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-28 shrink-0 text-muted-fg">
                        {"Logo"}
                      </dt>
                      <dd className="min-w-0 font-medium text-muted">
                        {"Tanpa logo"}
                      </dd>
                    </div>
                  </dl>
                </section>
                <section className="rounded-lg border border-line p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-brand-dark">
                      <span className="flex size-5 items-center justify-center rounded-full bg-brand-blue/10 text-[11px] font-bold text-brand-blue">
                        {"3"}
                      </span>
                      {"Referensi & sitasi"}
                    </h3>
                    <button type="button" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:underline" aria-label="Ubah Referensi &amp; sitasi">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pencil size-3" aria-hidden="true">
                        <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z">
                        </path>
                        <path d="m15 5 4 4">
                        </path>
                      </svg>
                      {"ubah"}
                    </button>
                  </div>
                  <dl className="mt-3 grid gap-x-6 gap-y-2 text-xs sm:grid-cols-2">
                    <div className="flex gap-2">
                      <dt className="w-28 shrink-0 text-muted-fg">
                        {"Gaya sitasi"}
                      </dt>
                      <dd className="min-w-0 font-medium text-brand-dark">
                        {"APA 7th"}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-28 shrink-0 text-muted-fg">
                        {"Asal referensi"}
                      </dt>
                      <dd className="min-w-0 font-medium text-brand-dark">
                        {"Indonesia + Internasional"}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-28 shrink-0 text-muted-fg">
                        {"Sumber referensi"}
                      </dt>
                      <dd className="min-w-0 font-medium text-brand-dark">
                        {"Umum"}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-28 shrink-0 text-muted-fg">
                        {"Tahun terbit"}
                      </dt>
                      <dd className="min-w-0 font-medium text-brand-dark">
                        {"Semua tahun"}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-28 shrink-0 text-muted-fg">
                        {"Bahasa tulisan"}
                      </dt>
                      <dd className="min-w-0 font-medium text-brand-dark">
                        {"Indonesia"}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-28 shrink-0 text-muted-fg">
                        {"Data fenomena"}
                      </dt>
                      <dd className="min-w-0 font-medium text-brand-dark">
                        {"Dicari otomatis"}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-28 shrink-0 text-muted-fg">
                        {"Data awal"}
                      </dt>
                      <dd className="min-w-0 font-medium text-muted">
                        {"Tidak diisi"}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-28 shrink-0 text-muted-fg">
                        {"Unggahan"}
                      </dt>
                      <dd className="min-w-0 font-medium text-muted">
                        {"Tidak ada"}
                      </dd>
                    </div>
                  </dl>
                </section>
                <p className="flex items-start gap-2 rounded-lg bg-amber-50 p-2.5 text-[11px] leading-snug text-amber-800 dark:bg-amber-400/10 dark:text-amber-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert mt-px size-3.5 shrink-0" aria-hidden="true">
                    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3">
                    </path>
                    <path d="M12 9v4">
                    </path>
                    <path d="M12 17h.01">
                    </path>
                  </svg>
                  {"Pilihan di atas menentukan arah seluruh naskah. Mengubahnya nanti berarti generate ulang."}
                </p>
              </div>
            </div>
            <div className="sticky bottom-3 z-20 items-center justify-between gap-3 rounded-full border border-line px-2 py-2 shadow-soft-lg mr-kaca hidden lg:flex">
              <p className="flex-1 whitespace-nowrap text-right text-xs text-muted-fg sm:text-center">
                <span className="hidden sm:inline">
                  {"Total "}
                </span>
                <b className="text-sm text-brand-dark">
                  {"—"}
                </b>
                <span className="hidden sm:inline">
                  {" · sisa "}
                  {"5"}
                </span>
              </p>
              <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 bg-brand-blue text-white hover:bg-brand-blue/90 h-9 px-4 text-[13px]" type="submit">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles">
                  <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z">
                  </path>
                  <path d="M20 3v4">
                  </path>
                  <path d="M22 5h-4">
                  </path>
                  <path d="M4 17v2">
                  </path>
                  <path d="M5 18H3">
                  </path>
                </svg>
                {"Buat proyek"}
              </button>
            </div>
          </div>
          <aside className="min-w-0 space-y-4 lg:sticky lg:top-5" aria-label="Pratinjau proyek">
            <div className="rounded-card border-kotak border-line bg-card shadow-soft p-4">
              <div className="mb-3 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-eye size-4 text-brand-blue" aria-hidden="true">
                  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0">
                  </path>
                  <circle cx="12" cy="12" r="3">
                  </circle>
                </svg>
                <p className="font-heading text-sm text-brand-dark">
                  {"Pratinjau sampul"}
                </p>
                <span className="ml-auto text-[11px] text-muted-fg">
                  {"mengikuti isianmu"}
                </span>
              </div>
              <div className="rounded-lg bg-surface px-3 py-4">
                <div className="mx-auto flex aspect-[1/1.414] w-full max-w-[272px] flex-col items-center bg-white px-5 pb-5 pt-6 text-center font-serif text-[#111] shadow-soft-lg">
                  <p className="text-[10px] font-bold tracking-wide">
                    {"SKRIPSI"}
                  </p>
                  <p className="mt-2.5 line-clamp-6 break-words text-[10px] font-bold uppercase leading-[1.35]">
                    <span className="text-[#9aa1ab]">
                      {"JUDUL PENELITIAN"}
                    </span>
                  </p>
                  <span className="my-auto flex size-[64px] items-center justify-center rounded-full border border-dashed border-[#c5cad3] text-[8px] leading-tight text-[#9aa1ab]">
                    {"Logo"}
                    <br />
                    {"kampus"}
                  </span>
                  <p className="px-2 text-[8px] leading-snug">
                    {"Diajukan untuk memenuhi salah satu syarat memperoleh gelar akademik"}
                  </p>
                  <div className="mt-3 text-[8px] leading-[1.45]">
                    <p>
                      {"Disusun oleh:"}
                    </p>
                    <p className="text-[9px] font-bold">
                      {"dedi busro5"}
                    </p>
                    <p>
                      <span className="text-[#9aa1ab]">
                        {"NIM. ———"}
                      </span>
                    </p>
                  </div>
                  <div className="mt-3 text-[8.5px] font-bold uppercase leading-[1.45]">
                    <p>
                      {"NAMA PROGRAM STUDI - MOHON DIGANTI"}
                    </p>
                    <p>
                      <span className="text-[#9aa1ab]">
                        {"FAKULTAS …"}
                      </span>
                    </p>
                    <p>
                      {"NAMA UNIVERSITAS - MOHON DIGANTI"}
                    </p>
                    <p>
                      {"2026/2027"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-card border-kotak border-line bg-card shadow-soft p-4">
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-list-tree size-4 text-brand-blue" aria-hidden="true">
                  <path d="M21 12h-8">
                  </path>
                  <path d="M21 6H8">
                  </path>
                  <path d="M21 18h-8">
                  </path>
                  <path d="M3 6v4c0 1.1.9 2 2 2h3">
                  </path>
                  <path d="M3 10v6c0 1.1.9 2 2 2h3">
                  </path>
                </svg>
                <p className="font-heading text-sm text-brand-dark">
                  {"Bab yang akan ditulis"}
                </p>
                <span className="ml-auto rounded-chip bg-secondary px-2 py-0.5 text-[11px] font-semibold text-muted-fg">
                  {"Metode belum dipilih"}
                </span>
              </div>
              <p className="mt-2 text-xs leading-snug text-muted-fg">
                {"Pilih metode penelitian dulu — susunan bab mengikuti metode."}
              </p>
            </div>
            <div className="rounded-card border-kotak border-line bg-card shadow-soft p-4">
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap size-4 text-ai" aria-hidden="true">
                  <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z">
                  </path>
                </svg>
                <p className="font-heading text-sm text-brand-dark">
                  {"Perkiraan kredit"}
                </p>
              </div>
              <p className="mt-2 text-xs leading-snug text-muted-fg">
                {"Muncul setelah metode penelitian dipilih."}
              </p>
              <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-success/10 px-2.5 py-2 text-xs font-medium text-success">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-gift size-3.5 shrink-0" aria-hidden="true">
                  <rect x="3" y="8" width="18" height="4" rx="1">
                  </rect>
                  <path d="M12 8v13">
                  </path>
                  <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7">
                  </path>
                  <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5">
                  </path>
                </svg>
                {" Sampul, halaman awal & daftar isi gratis"}
              </p>
              <p className="mt-2 text-[11px] leading-snug text-muted-fg">
                {"Dipotong per bab saat bab itu ditulis · sisa kreditmu "}
                <b className="text-brand-dark">
                  {"5"}
                </b>
              </p>
            </div>
          </aside>
        </div>
        <div className="sticky bottom-3 z-20 items-center justify-between gap-3 rounded-full border border-line px-2 py-2 shadow-soft-lg mr-kaca flex lg:hidden">
          <p className="flex-1 whitespace-nowrap text-right text-xs text-muted-fg sm:text-center">
            <span className="hidden sm:inline">
              {"Total "}
            </span>
            <b className="text-sm text-brand-dark">
              {"—"}
            </b>
            <span className="hidden sm:inline">
              {" · sisa "}
              {"5"}
            </span>
          </p>
          <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 bg-brand-blue text-white hover:bg-brand-blue/90 h-9 px-4 text-[13px]" type="submit">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles">
              <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z">
              </path>
              <path d="M20 3v4">
              </path>
              <path d="M22 5h-4">
              </path>
              <path d="M4 17v2">
              </path>
              <path d="M5 18H3">
              </path>
            </svg>
            {"Buat proyek"}
          </button>
        </div>
      </form>
    </div>
    <ProyekBaruAksi />
    </>
  );
}
