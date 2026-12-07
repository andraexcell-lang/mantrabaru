'use client';
import Link from 'next/link';
import { useState } from 'react';
import TemaToggle from './TemaToggle';
import Ikon from './Ikon';

// PERSIS LIVE: header chrome publik mantrariset.com.
const MENU = [
  { href: '/fitur', label: 'Fitur' },
  { href: '/asisten', label: 'Cari Artikel' },
  { href: '/harga', label: 'Harga' },
  { href: '/tentang', label: 'Tentang' },
  { href: '/faq', label: 'FAQ' },
];

const BASE = 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans';
const EKOR = 'transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0';
const BTN_DESK = `${BASE} font-medium ${EKOR}`;
const BTN_MOB = `${BASE} text-sm font-medium ${EKOR}`;

export default function SiteNav({ masuk = false, nama = '' }) {
  const [buka, setBuka] = useState(false);
  return (
    <header className="mr-kaca sticky top-0 z-50 border-b border-line/50">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 grid h-[52px] max-w-7xl grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label="Mantra Riset — Beranda" className="group flex items-center gap-2.5 transition-opacity hover:opacity-90 justify-self-start">
          <img src="/logo-mantra.svg" alt="Mantra Riset" className="shrink-0 transition-transform duration-200 group-hover:scale-105 h-7 w-auto" />
          <span className="font-heading font-bold tracking-tight text-brand-dark text-[1.0625rem]">Mantra Riset</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {MENU.map((m) => (
            <Link key={m.href} href={m.href} className="text-[13px] text-brand-dark/75 transition-colors hover:text-brand-dark">{m.label}</Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 justify-self-end lg:flex">
          <TemaToggle />
          <button type="button" title="Install App Mantra Riset" className="inline-flex h-9 items-center gap-1.5 rounded-md border border-brand-blue/40 px-3 text-xs font-semibold text-brand-blue transition-colors hover:bg-brand-blue/5">
            <Ikon nama="download" className="size-4" /> Install App
          </button>
          <Link href="/login" className={`${BTN_DESK} h-9 px-4 text-[13px] text-brand-dark/75 hover:bg-transparent hover:text-brand-dark`}>Masuk</Link>
          <Link href="/register" className={`${BTN_DESK} bg-brand-blue text-white hover:bg-brand-blue/90 h-9 px-4 text-[13px]`}>Daftar Gratis</Link>
        </div>

        <div className="flex items-center gap-2 justify-self-end lg:hidden">
          <button type="button" aria-label="Install App Mantra Riset" title="Install App Mantra Riset" className="flex items-center gap-1 rounded-full bg-brand-blue px-2.5 py-1.5 text-[11px] font-bold text-white shadow-sm active:scale-95">
            <Ikon nama="download" className="size-3.5" />
            <span className="max-[399px]:sr-only">Install</span>
          </button>
          <button aria-label="Buka menu" aria-expanded={buka} onClick={() => setBuka((v) => !v)} className="flex size-9 items-center justify-center rounded-full text-brand-dark transition-colors hover:bg-secondary">
            <Ikon nama="menu" tebal={1.75} className="size-5" />
          </button>
        </div>
      </div>

      <div className={`border-line/50 bg-surface/95 lg:hidden ${buka ? 'max-h-[80vh] overflow-y-auto' : 'max-h-0 overflow-hidden'} border-t-0`}>
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col py-3">
          {MENU.map((m) => (
            <Link key={m.href} href={m.href} onClick={() => setBuka(false)} className="border-b border-line/50 py-3.5 text-[1.0625rem] text-brand-dark transition-colors hover:text-brand-blue">{m.label}</Link>
          ))}
          <div className="mt-4 flex flex-col gap-2.5">
            <div className="pb-1">
              <TemaToggle label />
            </div>
            <button type="button" className="flex w-full items-center justify-center gap-2 rounded-md border border-brand-blue/40 bg-brand-blue/5 px-4 py-2 text-sm font-semibold text-brand-blue">
              <Ikon nama="download" className="size-4" /> Install App Mantra Riset
            </button>
            <Link href="/login" className={`${BTN_MOB} border border-line-kuat bg-card text-brand-dark hover:bg-secondary h-11 px-5 py-2`}>Masuk</Link>
            <Link href="/register" className={`${BTN_MOB} bg-brand-blue text-white hover:bg-brand-blue/90 h-11 px-5 py-2`}>Daftar Gratis</Link>
          </div>
        </div>
      </div>
    </header>
  );
}
