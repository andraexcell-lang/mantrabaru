'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Ikon from './Ikon';

const MENU = [
  { href: '/dashboard/admin', label: 'Ringkasan', ikon: 'chart-column' },
  { href: '/dashboard/admin/pengguna', label: 'Pengguna', ikon: 'users-round' },
  { href: '/dashboard/admin/proyek', label: 'Proyek', ikon: 'file-text' },
  { href: '/dashboard/admin/transaksi', label: 'Transaksi', ikon: 'credit-card' },
  { href: '/dashboard/admin/kredit', label: 'Kredit', ikon: 'wallet' },
  { href: '/dashboard/admin/langganan', label: 'Langganan', ikon: 'calendar-days' },
  { href: '/dashboard/admin/voucher', label: 'Voucher', ikon: 'gift' },
  { href: '/dashboard/admin/institusi', label: 'Institusi', ikon: 'graduation-cap' },
  { href: '/dashboard/admin/komunitas', label: 'Komunitas', ikon: 'message-circle' },
  { href: '/dashboard/admin/afiliasi', label: 'Afiliasi', ikon: 'user-check' },
  { href: '/dashboard/admin/pengaturan', label: 'Pengaturan', ikon: 'settings' },
  { href: '/dashboard/admin/ai', label: 'Mesin AI', ikon: 'sparkles' },
  { href: '/dashboard/admin/kunci-ai', label: 'Kunci AI (Fallback)', ikon: 'list-checks' },
  { href: '/dashboard/admin/prompt', label: 'Struktur Prompt AI', ikon: 'layers' },
];

export default function AdminShell({ user, children }) {
  const path = usePathname() || '';
  const aktif = (href) => (href === '/dashboard/admin' ? path === href : path === href || path.startsWith(href + '/'));

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-4">
      <section className="card overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 bg-gradient-to-r from-brand-dark via-[#1e2f52] to-brand-blue px-4 py-3.5 text-white sm:px-5">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/15">
            <Ikon nama="shield-check" className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/70">Panel Admin</p>
            <h1 className="truncate font-heading text-base font-bold sm:text-lg">Mantra Riset — Kendali Operasional</h1>
          </div>
          <span className="ml-auto rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold tracking-wide">ADMIN</span>
          <span className="w-full truncate text-xs text-white/80 sm:w-auto">
            {user?.nama} · {user?.email}
          </span>
        </div>
        <nav className="flex gap-1 overflow-x-auto p-2" aria-label="Navigasi admin">
          {MENU.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                aktif(m.href) ? 'bg-brand-blue/10 text-brand-blue' : 'text-muted-fg hover:bg-secondary hover:text-brand-dark'
              }`}
            >
              <Ikon nama={m.ikon} className="size-4" />
              <span className="whitespace-nowrap">{m.label}</span>
            </Link>
          ))}
        </nav>
      </section>
      {children}
    </div>
  );
}