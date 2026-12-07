import Ikon from './Ikon';

const WARNA = {
  biru: 'bg-brand-blue/10 text-brand-blue',
  hijau: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  emas: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  ungu: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
  merah: 'bg-danger/10 text-danger',
  teal: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
  slate: 'bg-slate-500/10 text-slate-600 dark:text-slate-300',
};

export function StatCard({ label, nilai, sub, ikon = 'chart-column', warna = 'biru' }) {
  return (
    <div className="card-pad">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
        <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${WARNA[warna] || WARNA.biru}`}>
          <Ikon nama={ikon} className="size-4" />
        </span>
      </div>
      <p className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-brand-dark">{nilai}</p>
      {sub ? <p className="mt-1 text-xs text-muted-fg">{sub}</p> : null}
    </div>
  );
}

export function Judul({ ikon, judul, sub, aksi }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {ikon ? (
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-blue/10 text-brand-blue">
          <Ikon nama={ikon} className="size-5" />
        </span>
      ) : null}
      <div className="min-w-0">
        <h2 className="font-heading text-lg font-bold text-brand-dark">{judul}</h2>
        {sub ? <p className="text-sm text-muted-fg">{sub}</p> : null}
      </div>
      {aksi ? <div className="ml-auto">{aksi}</div> : null}
    </div>
  );
}

const BADGE = { biru: 'badge-blue', hijau: 'badge-green', emas: 'badge-gold', merah: 'badge-red', abu: 'badge-gray' };
export function Badge({ children, warna = 'abu' }) {
  return <span className={BADGE[warna] || BADGE.abu}>{children}</span>;
}

export function Kosong({ children = 'Belum ada data.' }) {
  return <div className="rounded-xl border border-dashed border-line p-6 text-center text-sm text-muted-fg">{children}</div>;
}