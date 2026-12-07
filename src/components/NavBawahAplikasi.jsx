'use client';
// Nav bawah aplikasi (PWA mobile) — di live bilah ini HANYA tampil saat aplikasi
// dipasang (display-mode: standalone), karena itu markup-nya tidak pernah terekam
// di docs/live-capture (capture memakai browser biasa). Kelas & perilakunya
// mengikuti CSS live apa adanya:
//   html.mr-nav-bawah body{padding-bottom:calc(4rem + env(safe-area-inset-bottom))}
//   html.mr-nav-bawah .mr-apung{transform:translateY(calc(-4rem - env(safe-area-inset-bottom)))}
//   html.mr-nav-bawah .mr-laci{...padding-bottom:calc(4rem + env(safe-area-inset-bottom))}
//   html.mr-chat-terbuka .mr-nav-aplikasi{display:none}
//   @media (display-mode:standalone){.mr-nav-aplikasi{user-select:none;-webkit-touch-callout:none}}
// Jadi tinggi bilah = 4rem (h-16) dan area aman iPhone ikut diperhitungkan.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Ikon from './Ikon';

// 5 pintasan paling sering dipakai di HP (label pendek, sama dengan item sidebar live).
const ITEM = [
  { nama: 'Dashboard', href: '/dashboard/member', ikon: 'house' },
  { nama: 'AI', href: '/dashboard/member/asisten', ikon: 'sparkles' },
  { nama: 'Proyek', href: '/dashboard/member/proyek', ikon: 'file-text' },
  { nama: 'Diskusi', href: '/dashboard/member/komunitas', ikon: 'users-round' },
  { nama: 'Kredit', href: '/dashboard/member/billing', ikon: 'wallet' },
];

function aktif(path, href) {
  if (!path) return false;
  if (href === '/dashboard/member') return path === href;
  return path === href || path.startsWith(href + '/');
}

export default function NavBawahAplikasi() {
  const path = usePathname();
  // SSR = null (tampilan browser biasa tetap 100% sama dengan live);
  // bilah baru muncul setelah JS tahu ini PWA terpasang.
  const [terpasang, setTerpasang] = useState(false);

  useEffect(() => {
    const cek = () => {
      const pwa =
        window.matchMedia('(display-mode: standalone)').matches ||
        window.matchMedia('(display-mode: fullscreen)').matches ||
        window.matchMedia('(display-mode: minimal-ui)').matches ||
        window.navigator.standalone === true ||
        new URLSearchParams(window.location.search).get('pwa') === '1'; // untuk uji manual
      setTerpasang(pwa);
      if (pwa) {
        document.documentElement.classList.add('mr-nav-bawah', 'mr-terpasang');
      } else {
        document.documentElement.classList.remove('mr-nav-bawah', 'mr-terpasang');
      }
    };
    cek();
    const mm = window.matchMedia('(display-mode: standalone)');
    mm.addEventListener?.('change', cek);
    window.addEventListener('resize', cek);
    return () => {
      mm.removeEventListener?.('change', cek);
      window.removeEventListener('resize', cek);
      document.documentElement.classList.remove('mr-nav-bawah', 'mr-terpasang');
    };
  }, []);

  if (!terpasang) return null;

  return (
    <nav
      aria-label="Navigasi aplikasi"
      className="mr-nav-aplikasi fixed inset-x-0 bottom-0 z-40 flex h-16 items-stretch border-t border-line bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      {ITEM.map((t) => {
        const nyala = aktif(path, t.href);
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={nyala ? 'page' : undefined}
            className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-1 px-1 text-[10.5px] font-semibold transition-colors ${
              nyala ? 'text-brand-blue' : 'text-muted-fg hover:text-brand-dark'
            }`}
          >
            <span className={`grid size-7 place-items-center rounded-full transition-colors ${nyala ? 'bg-brand-blue/10' : ''}`}>
              <Ikon nama={t.ikon} className="size-5" />
            </span>
            <span className="truncate">{t.nama}</span>
          </Link>
        );
      })}
    </nav>
  );
}