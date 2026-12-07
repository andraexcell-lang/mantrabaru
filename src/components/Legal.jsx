import { LEGAL_LIVE } from '@/lib/seed/legal.js';

// Halaman legal (privasi/refund/syarat) — markup, kelas, & urutan teks persis halaman live.
// Sumber konten: src/lib/seed/legal.js (hasil ekstraksi scripts/live/ekstrak-legal.mjs).
export default function Legal({ judul, kunci }) {
  const data = LEGAL_LIVE[kunci] || { diperbarui: '', seksi: [] };
  return (
    <section className="py-20">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-3xl">
        <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-secondary text-muted-fg">Legal</span>
        <h1 className="mt-4 text-4xl font-heading text-brand-dark">{judul}</h1>
        <p className="mt-2 text-sm text-muted">Terakhir diperbarui: {data.diperbarui}</p>
        <div className="mt-10 space-y-8">
          {data.seksi.map((s) => (
            <div key={s.judul}>
              <h2 className="text-lg font-heading text-brand-dark">{s.judul}</h2>
              <div className="mt-2 space-y-3 leading-relaxed text-muted-fg">
                {s.paragraf.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
