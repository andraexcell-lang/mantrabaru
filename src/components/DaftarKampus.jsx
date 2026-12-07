'use client';
import Link from 'next/link';
import { useDeferredValue, useMemo, useState } from 'react';
import { Card } from '@/components/Card';
import Ikon from '@/components/Ikon';
import { inisial } from '@/lib/pedoman';

/* Normalisasi teks pencarian: buang diakritik & tanda baca. */
const norm = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const KELAS_GRID = 'grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6';

export function LogoKampus({ kampus, className }) {
  if (kampus.logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={kampus.logo}
        alt={`Logo ${kampus.nama}`}
        loading="lazy"
        className={['object-contain', className].filter(Boolean).join(' ')}
      />
    );
  }
  return (
    <span
      className={['flex items-center justify-center rounded-full bg-brand-blue/10 font-heading text-sm text-brand-blue', className]
        .filter(Boolean)
        .join(' ')}
      aria-hidden="true"
    >
      {inisial(kampus)}
    </span>
  );
}

function Kartu({ k }) {
  return (
    <Link href={`/dashboard/member/pedoman-kampus/${k.slug}`} className="group block h-full">
      <Card className="flex h-full flex-col items-center gap-2 rounded-xl p-3 text-center transition-all group-hover:-translate-y-px group-hover:border-brand-blue/40 group-hover:shadow-sm">
        <span className="flex size-16 items-center justify-center rounded-lg bg-white p-1.5 dark:bg-white/95">
          <LogoKampus kampus={k} className="size-full" />
        </span>
        <span className="line-clamp-2 text-sm font-semibold leading-snug text-brand-dark">{k.nama}</span>
        <span className="text-xs text-muted-fg">{k.kota}</span>
        {!k.punyaPedoman && (
          <span className="rounded-chip bg-muted/40 px-2 py-0.5 text-[11px] text-muted-fg">
            {k.kerangkaMantra ? 'Kerangka populer, bukan resmi' : 'Pedoman belum tersedia'}
          </span>
        )}
      </Card>
    </Link>
  );
}

export default function DaftarKampus({ kampus, teratas }) {
  const [cari, setCari] = useState('');
  const cariTertunda = useDeferredValue(cari);

  const hasil = useMemo(() => {
    const kunci = norm(cariTertunda);
    if (!kunci) return kampus;
    return kampus.filter((k) => norm(`${k.nama} ${k.singkatan} ${k.kota}`).includes(kunci));
  }, [kampus, cariTertunda]);

  const kampusTeratas = useMemo(
    () => teratas.map((s) => kampus.find((k) => k.slug === s)).filter(Boolean),
    [kampus, teratas],
  );

  return (
    <div className="space-y-5">
      <label className="relative block">
        <span className="sr-only">Cari kampus</span>
        <Ikon
          nama="search"
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-fg"
        />
        <input
          type="search"
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          placeholder="Cari nama atau singkatan kampus, mis. UNPAM, Universitas Negeri Yogyakarta…"
          className="h-11 w-full rounded-xl border border-line bg-card pl-9 pr-9 text-sm text-brand-dark outline-none placeholder:text-muted-fg focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
        />
        {cari && (
          <button
            type="button"
            onClick={() => setCari('')}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-fg hover:text-brand-dark"
            aria-label="Hapus pencarian"
          >
            <Ikon nama="x" className="size-4" />
          </button>
        )}
      </label>

      {!cari.trim() && kampusTeratas.length > 0 && (
        <section className="space-y-2">
          <h2 className="font-heading text-[15px] text-brand-dark">Kampus teratas</h2>
          <div className={KELAS_GRID}>
            {kampusTeratas.map((k) => (
              <Kartu k={k} key={k.slug} />
            ))}
          </div>
        </section>
      )}

      <section className="space-y-2">
        <h2 className="font-heading text-[15px] text-brand-dark">
          {cari.trim() ? `Hasil pencarian (${hasil.length})` : `Semua kampus (${kampus.length})`}
        </h2>
        {hasil.length ? (
          <div className={KELAS_GRID}>
            {hasil.map((k) => (
              <Kartu k={k} key={k.slug} />
            ))}
          </div>
        ) : (
          <Card className="rounded-xl p-4 text-sm text-muted-fg">
            Kampus itu belum ada di katalog. Kamu tetap bisa membuat proyek dan mengunggah berkas pedoman kampusmu
            sendiri di{' '}
            <Link href="/dashboard/member/proyek-baru" className="font-semibold text-brand-blue hover:underline">
              Proyek Baru
            </Link>
            .
          </Card>
        )}
      </section>
    </div>
  );
}
