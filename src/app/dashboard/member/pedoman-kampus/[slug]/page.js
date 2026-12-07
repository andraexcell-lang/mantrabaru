import Link from 'next/link';
import { notFound } from 'next/navigation';
import { bakuPedoman, kampusPedoman } from '@/lib/pedoman-data';
import PedomanKampusClient from '@/components/PedomanKampusClient';
import Ikon from '@/components/Ikon';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const k = kampusPedoman(slug);
  return { title: k ? `Pedoman ${k.nama}` : 'Pedoman Kampus' };
}

export default async function PedomanDetailPage({ params }) {
  const { slug } = await params;
  const kampus = kampusPedoman(slug);
  if (!kampus) notFound();

  return (
    <div className="mx-auto max-w-7xl space-y-5">
      <Link
        href="/dashboard/member/pedoman-kampus"
        className="inline-flex items-center gap-1 text-xs font-semibold text-muted-fg hover:text-brand-blue"
      >
        <Ikon nama="arrow-left" className="size-3.5" /> Semua kampus
      </Link>

      <div className="flex items-center gap-3">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm dark:bg-white/95">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={kampus.logo || `/logo-kampus/${kampus.slug}.png`}
            alt={`Logo ${kampus.nama}`}
            loading="lazy"
            className="object-contain size-full"
          />
        </span>
        <div className="min-w-0">
          <h1 className="text-xl font-heading text-brand-dark">{kampus.nama}</h1>
          <p className="text-sm text-muted-fg">{`${kampus.singkatan} · ${kampus.kota}`}</p>
        </div>
      </div>

      <PedomanKampusClient kampus={kampus} baku={bakuPedoman()} />

      <p className="text-xs text-muted-fg">
        Mantra Riset tidak berafiliasi dengan kampus mana pun; logo milik kampus masing-masing.
      </p>
    </div>
  );
}
