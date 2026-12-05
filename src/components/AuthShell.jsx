import Link from 'next/link';

export default function AuthShell({ judul, sub, children, samping }) {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      <div className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-6 inline-flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-blue text-lg font-black text-white">M</span>
            <span className="h-title">Mantra Riset</span>
          </Link>
          <h1 className="h-title text-2xl">{judul}</h1>
          {sub && <p className="muted mt-1.5">{sub}</p>}
          <div className="mt-6">{children}</div>
        </div>
      </div>
      <div className="hero-grid hidden border-l border-line bg-card lg:block">
        <div className="flex h-full flex-col justify-center px-12">
          {samping || (
            <>
              <p className="h-title text-3xl leading-snug">Dari judul sampai sidang, dalam satu tempat.</p>
              <ul className="muted mt-6 space-y-3 text-sm">
                <li>✓ Generate Bab I–V per sub-bab</li>
                <li>✓ Referensi SINTA &amp; Scopus yang bisa diverifikasi</li>
                <li>✓ Cek plagiasi Turnitin ≤ 24 jam</li>
                <li>✓ Simulasi sidang dengan penguji AI</li>
              </ul>
              <p className="muted mt-8 text-xs">Gratis 3 kali brainstorming judul. Tanpa kartu kredit.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
