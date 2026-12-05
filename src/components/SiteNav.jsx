'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import TemaToggle from './TemaToggle';

const MENU = [
  { href: '/fitur', label: 'Fitur' },
  { href: '/paket', label: 'Paket' },
  { href: '/harga', label: 'Harga' },
  { href: '/asisten', label: 'Asisten AI' },
  { href: '/panduan', label: 'Panduan' },
  { href: '/blog', label: 'Blog' },
  { href: '/plugin-word', label: 'Plugin Word' },
];

export default function SiteNav({ masuk = false, nama = '' }) {
  const path = usePathname();
  const [buka, setBuka] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-surface/85 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-blue text-lg font-black text-white">M</span>
          <span className="h-title text-lg leading-none">
            Mantra Riset
            <span className="block text-[10px] font-semibold uppercase tracking-widest text-brand-blue">AI Penelitian</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {MENU.map((m) => (
            <Link key={m.href} href={m.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${path === m.href ? 'bg-brand-light text-brand-blue dark:bg-blue-950' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}>
              {m.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <TemaToggle />
          {masuk ? (
            <Link href="/dashboard/member" className="btn-primary btn-sm">{nama ? `Dasbor ${nama.split(' ')[0]}` : 'Dasbor'}</Link>
          ) : (
            <>
              <Link href="/login" className="hidden btn-ghost btn-sm sm:inline-flex">Masuk</Link>
              <Link href="/daftar" className="btn-primary btn-sm">Coba Gratis</Link>
            </>
          )}
          <button className="rounded-lg border border-line p-2 lg:hidden" onClick={() => setBuka((v) => !v)} aria-label="Menu">
            <span className="block h-0.5 w-5 bg-current" /><span className="mt-1 block h-0.5 w-5 bg-current" /><span className="mt-1 block h-0.5 w-5 bg-current" />
          </button>
        </div>
      </div>
      {buka && (
        <div className="border-t border-line bg-surface lg:hidden">
          <div className="container-x grid gap-1 py-3">
            {MENU.map((m) => (
              <Link key={m.href} href={m.href} onClick={() => setBuka(false)} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800">{m.label}</Link>
            ))}
            <Link href="/login" onClick={() => setBuka(false)} className="rounded-lg px-3 py-2 text-sm font-semibold text-brand-blue">Masuk</Link>
          </div>
        </div>
      )}
    </header>
  );
}
