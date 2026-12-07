'use client';
import { useState } from 'react';
import Ikon from '@/components/Ikon';

/* Akordeon FAQ halaman publik (beranda & harga).
   Markup SSR disamakan persis dengan Radix Accordion versi live: saat tertutup
   panel tidak merender teks jawaban, sehingga subtree <main> identik dengan capture. */
const KELAS_TOMBOL =
  'flex flex-1 items-center justify-between gap-6 py-5 text-left text-[1.0625rem] font-medium leading-snug text-brand-dark transition-colors hover:text-brand-blue [&[data-state=open]>svg]:rotate-45';
const KELAS_PANEL =
  'overflow-hidden text-[0.9375rem] text-muted-fg data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down';
const GAYA_PANEL = {
  '--radix-accordion-content-height': 'var(--radix-collapsible-content-height)',
  '--radix-accordion-content-width': 'var(--radix-collapsible-content-width)',
};

export default function AkordeonRiset({ items = [], className = '' }) {
  const [buka, setBuka] = useState(() => new Set());
  const tukar = (i) =>
    setBuka((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <div className={className} data-orientation="vertical">
      {items.map((it, i) => {
        const terbuka = buka.has(i);
        const st = terbuka ? 'open' : 'closed';
        return (
          <div key={i} data-state={st} data-orientation="vertical" className="border-b border-line">
            <h3 data-orientation="vertical" data-state={st} className="flex">
              <button
                type="button"
                aria-expanded={terbuka}
                data-state={st}
                data-orientation="vertical"
                id={`akordeon-riset-t${i}`}
                className={KELAS_TOMBOL}
                data-radix-collection-item=""
                onClick={() => tukar(i)}
              >
                {it.q}
                <Ikon nama="plus" className="size-5 shrink-0 text-muted-fg transition-transform duration-300" />
              </button>
            </h3>
            <div
              data-state={st}
              id={`akordeon-riset-p${i}`}
              hidden={!terbuka}
              role="region"
              aria-labelledby={`akordeon-riset-t${i}`}
              data-orientation="vertical"
              className={KELAS_PANEL}
              style={GAYA_PANEL}
            >
              {terbuka && <p className="pb-5">{it.a}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}