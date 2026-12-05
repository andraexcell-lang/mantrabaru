import Link from 'next/link';
import { rp } from '@/lib/ui.js';

export function Section({ id, eyebrow, judul, desc, anak, className = '' }) {
  return (
    <section id={id} className={`py-14 ${className}`}>
      <div className="container-x">
        {(eyebrow || judul) && (
          <div className="mx-auto mb-9 max-w-2xl text-center">
            {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-widest text-brand-blue">{eyebrow}</p>}
            {judul && <h2 className="h-title text-3xl sm:text-4xl">{judul}</h2>}
            {desc && <p className="muted mt-3">{desc}</p>}
          </div>
        )}
        {anak}
      </div>
    </section>
  );
}

export function KreditPill({ kredit }) {
  if (kredit === 0) return <span className="badge-green">Gratis</span>;
  if (kredit === 'sesuai aksi') return <span className="badge-gray">Sesuai aksi</span>;
  return <span className="badge-gold">🪙 {kredit} kredit</span>;
}

export function ToolCard({ tool }) {
  return (
    <Link href={tool.href} className="card group flex flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-lift">
      <div className="mb-3 flex items-start justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-light text-xl dark:bg-blue-950">{tool.ikon}</span>
        {tool.hot ? <span className="badge-red">HOT</span> : <KreditPill kredit={tool.kredit} />}
      </div>
      <p className="h-title text-base">{tool.label}</p>
      <p className="muted mt-1 flex-1">{tool.desc}</p>
      <span className="mt-3 text-sm font-semibold text-brand-blue group-hover:underline">Buka →</span>
    </Link>
  );
}

export function Stat({ angka, label }) {
  return (
    <div className="text-center">
      <p className="h-title text-3xl text-brand-blue">{angka}</p>
      <p className="muted mt-1 text-xs">{label}</p>
    </div>
  );
}

function BarisPaket({ p, ke }) {
  return (
    <div className={`card relative flex flex-col p-6 ${p.tier === 'profesor' ? 'ring-2 ring-brand-gold' : ''}`}>
      {p.tier === 'profesor' && <span className="absolute -top-3 left-6 badge-gold">Paling populer</span>}
      <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">{p.nama}</p>
      <p className="h-title mt-1 text-lg">{p.durasi}</p>
      <div className="mt-3 flex items-end gap-2">
        <span className="h-title text-3xl">{rp(p.harga)}</span>
        {p.hargaCoret ? <span className="text-sm text-muted-fg line-through">{rp(p.hargaCoret)}</span> : null}
      </div>
      <p className="mt-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
        🪙 {p.kredit} kredit{p.bonus ? ` + ${p.bonus} bonus` : ''}
      </p>
      <ul className="mt-4 flex-1 space-y-2">
        {p.fitur.map((f) => (
          <li key={f} className="flex gap-2 text-sm text-muted-fg"><span className="text-brand-blue">✓</span>{f}</li>
        ))}
      </ul>
      <Link href={ke} className="btn-primary mt-5 w-full">Pilih paket</Link>
    </div>
  );
}

export function PricingTable({ paket, ke = '/daftar', hanyaTier }) {
  const daftar = Object.values(paket).filter((p) => !hanyaTier || p.tier === hanyaTier);
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {daftar.map((p) => <BarisPaket key={p.id} p={p} ke={`${ke}${ke.includes('?') ? '&' : '?'}paket=${p.id}`} />)}
    </div>
  );
}
