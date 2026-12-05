import { FITUR } from '@/lib/seed/konten.js';
import { TOOLS } from '@/lib/seed/tools.js';
import { ToolCard } from '@/components/Bits';
import PageHero from '@/components/PageHero';

export const metadata = { title: 'Fitur' };

export default function FiturPage() {
  return (
    <>
      <PageHero eyebrow="Fitur" judul="Semua alat yang Anda butuhkan" desc="25+ fitur dari pencarian judul sampai simulasi sidang, dalam satu langganan." />
      <div className="container-x space-y-14 py-12">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FITUR.map((f) => (
            <div key={f.id} className="card p-5">
              <div className="mb-3 flex items-start justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-light text-xl dark:bg-blue-950">{f.ikon}</span>
                <span className="badge-gray">{f.tag}</span>
              </div>
              <p className="h-title text-base">{f.judul}</p>
              <p className="muted mt-1">{f.desc}</p>
            </div>
          ))}
        </section>
        <section>
          <h2 className="h-title mb-5 text-2xl">Jelajahi seluruh alat</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Object.values(TOOLS).map((t) => <ToolCard key={t.href} tool={t} />)}
          </div>
        </section>
      </div>
    </>
  );
}
