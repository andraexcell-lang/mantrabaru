import Ikon from '@/components/Ikon';

export default function DosenAiLive({ judul = '' }) {
  return (
    <div className="-mx-3 -mb-3 flex h-[calc(100dvh_-_57px)] flex-col overflow-hidden bg-card first:-mt-3 lg:-mx-5 lg:-mb-5 lg:h-[calc(100dvh_-_52px)] lg:first:-mt-5">
      <header className="shrink-0 border-b border-line px-4 py-2.5 lg:px-6">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-3 gap-y-2">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <span className="flex shrink-0 items-center justify-center rounded-full bg-violet-500/10 size-8"><img src="/logo-mantra.svg" alt="" className="size-5" /></span>
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-brand-dark">
                <span className="truncate">Tanya Dosen AI</span>
                <span className="shrink-0 rounded font-semibold bg-violet-500/15 text-violet-700 dark:text-violet-300 px-1 text-[10px]" title="Jawaban otomatis AI — bisa keliru, periksa kembali bila ragu">AI</span>
              </p>
              <p className="flex items-center gap-1 text-[11px] text-muted-fg"><Ikon nama="lock" className="size-3 shrink-0" /> Privat — tidak tampil di grup, tidak terlihat pengguna lain</p>
            </div>
          </div>
        </div>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 lg:px-6">
        <div className="mx-auto max-w-3xl space-y-5">
          <div className="flex flex-col items-center pt-6 text-center sm:pt-10">
            <span className="flex shrink-0 items-center justify-center rounded-full bg-violet-500/10 size-14"><img src="/logo-mantra.svg" alt="" className="size-9" /></span>
            <h1 className="mt-3 font-heading text-xl font-bold text-brand-dark">Tanya apa saja tentang naskahmu</h1>
            <p className="mt-1.5 max-w-md text-sm text-muted-fg">Dosen AI Mantra Riset{' '}membaca isi bab <span className="font-medium text-brand-dark">{judul || 'naskahmu'}</span> sesuai pertanyaanmu, lalu menjawab seperti dosen pembimbing.</p>
          </div>
        </div>
      </div>
      <div className="shrink-0 border-t border-line bg-card px-4 pb-3 pt-2.5 lg:px-6">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col items-start gap-2 rounded-xl border border-line bg-surface p-3.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-brand-dark">Tanya Dosen AI khusus akun dengan paket berlangganan yang masih aktif.</p>
            <a className="inline-flex h-9 shrink-0 items-center rounded-lg bg-brand-blue px-4 text-sm font-semibold text-white hover:bg-brand-blue/90" href="/dashboard/member/billing">Lihat Paket</a>
          </div>
        </div>
      </div>
    </div>
  );
}