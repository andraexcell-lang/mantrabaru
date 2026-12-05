'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import TemaToggle from './TemaToggle';
import GerbangLangganan, { picuGerbangLangganan } from './GerbangLangganan';
import { toast } from '@/components/Toaster';
import { GRUP_SIDEBAR, TOOLS } from '@/lib/seed/tools.js';

function TemaSeg({ gelap, switchTema }) {
  return (
    <div className="flex items-center gap-1 rounded-xl border border-line p-1 text-xs">
      <button type="button" onClick={() => switchTema(false)} className={`flex-1 rounded-lg px-2 py-1.5 font-semibold ${!gelap ? 'bg-brand-light text-brand-blue dark:bg-slate-800' : 'text-muted-fg'}`}>Terang</button>
      <button type="button" onClick={() => switchTema(true)} className={`flex-1 rounded-lg px-2 py-1.5 font-semibold ${gelap ? 'bg-brand-light text-brand-blue dark:bg-slate-800' : 'text-muted-fg'}`}>Gelap</button>
    </div>
  );
}

export default function DashShell({ user, langganan, kredit, children }) {
  const path = usePathname();
  const router = useRouter();
  const [buka, setBuka] = useState(false);
  const [cari, setCari] = useState('');
  const [gelap, setGelap] = useState(false);
  const admin = user?.role === 'admin';
  const berakhir = !admin && !!langganan?.sampai && new Date(langganan.sampai).getTime() < Date.now();
  const saldoTeks = admin ? '∞' : (kredit?.saldo ?? 0);

  function switchTema(next) {
    setGelap(next);
    document.documentElement.classList.toggle('dark', next);
    try { localStorage.setItem('mantra-tema', next ? 'dark' : 'light'); } catch {}
  }
  useEffect(() => { setGelap(document.documentElement.classList.contains('dark')); }, []);

  async function keluar() {
    try { await fetch('/api/auth/signout', { method: 'POST' }); } catch {}
    window.location.href = '/';
  }

  const cocok = Object.values(TOOLS).filter((t) => cari && t.label.toLowerCase().includes(cari.toLowerCase())).slice(0, 6);

  const NavLink = ({ t }) => {
    const aktif = path === t.href;
    return (
      <Link href={t.href} onClick={() => setBuka(false)}
        className={`group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition ${aktif ? 'bg-brand-blue text-white shadow-lift' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}>
        <span className="w-5 text-center">{t.ikon}</span>
        <span className="flex-1 truncate">{t.label}</span>
        {t.hot && <span className={`rounded px-1 text-[9px] font-bold ${aktif ? 'bg-white text-brand-blue' : 'bg-red-100 text-red-600'}`}>HOT</span>}
      </Link>
    );
  };

  return (
    <div className="flex min-h-screen bg-surface">
      {/* SIDEBAR */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 overflow-y-auto scroll-thin border-r border-line bg-card transition-transform lg:static lg:translate-x-0 ${buka ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-16 items-center gap-2 border-b border-line px-4">
          <Link href="/dashboard/member" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-blue text-sm font-black text-white">M</span>
            <span className="h-title text-sm">Mantra Riset</span>
          </Link>
        </div>
        <div className="p-3">
          <Link href="/dashboard/member/proyek-baru" className="btn-primary mb-3 w-full btn-sm">+ Proyek Baru</Link>
          {GRUP_SIDEBAR.map((g) => (
            <div key={g.id} className="mb-4">
              {g.label && <p className="mb-1.5 px-3 text-[10px] font-bold uppercase tracking-widest text-muted-fg">{g.label}</p>}
              <nav className="space-y-0.5">
                {g.item.map((k) => TOOLS[k] && <NavLink key={k} t={TOOLS[k]} />)}
              </nav>
            </div>
          ))}
        </div>
        {/* Footer sidebar — persis live: Install App → Terang/Gelap → user + Keluar */}
        <div className="sticky bottom-0 space-y-2 border-t border-line bg-card p-3">
          <div className="rounded-xl border border-line p-3">
            <p className="text-xs font-semibold">Install App Mantra Riset</p>
            <p className="muted mt-0.5 text-[11px]">Buka cepat dari layar utama</p>
            <button type="button" onClick={() => toast('Buka menu browser → “Tambahkan ke layar utama”.', 'ok')} className="btn-ghost btn-sm mt-2 w-full">Install sekarang</button>
          </div>
          <TemaSeg switchTema={switchTema} gelap={gelap} />
          <div className="flex items-center justify-between rounded-xl border border-line px-3 py-2">
            <span className="flex min-w-0 items-center gap-2">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-blue text-[10px] font-bold text-white">{user?.nama?.[0]?.toUpperCase() || 'U'}</span>
              <span className="truncate text-xs font-semibold">{user?.nama}</span>
              {admin && <span className="rounded px-1 py-0.5 text-[9px] font-black tracking-widest text-white bg-brand-gold">ADMIN</span>}
            </span>
            <button onClick={keluar} className="text-xs font-semibold text-muted-fg hover:text-red-600">Keluar</button>
          </div>
        </div>
      </aside>

      {buka && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setBuka(false)} />}

      {/* MAIN */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-surface/85 px-4 backdrop-blur">
          <button className="rounded-lg border border-line p-2 lg:hidden" onClick={() => setBuka(true)} aria-label="Menu">
            <span className="block h-0.5 w-4 bg-current" /><span className="mt-1 block h-0.5 w-4 bg-current" /><span className="mt-1 block h-0.5 w-4 bg-current" />
          </button>
          <div className="relative w-full max-w-sm">
            <input value={cari} onChange={(e) => setCari(e.target.value)} placeholder="Cari fitur…" className="field py-2 pl-9" />
            <span className="pointer-events-none absolute left-3 top-2.5 text-muted-fg">⌕</span>
            {cocok.length > 0 && (
              <div className="absolute left-0 top-11 w-full rounded-xl border border-line bg-card p-1 shadow-soft">
                {cocok.map((t) => <Link key={t.href} href={t.href} onClick={() => setCari('')} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800"><span>{t.ikon}</span>{t.label}</Link>)}
              </div>
            )}
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Link href="/dashboard/member/kredit" className="badge-gold hidden sm:inline-flex">🪙 {saldoTeks}</Link>
            <Link href="/dashboard/member/settings" className="hidden h-9 w-9 place-items-center rounded-xl border border-line sm:grid" aria-label="Pengaturan">🔔</Link>
            <TemaToggle />
          </div>
        </header>
        {berakhir && (
          <div className="flex flex-wrap items-center gap-3 border-b border-amber-300 bg-amber-50 px-4 py-2 text-xs text-amber-800 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
            <span className="font-semibold">Masa langganan berakhir.</span>
            <span>Masa aktifmu sudah berakhir — ini bukan soal kredit. Sisa {saldoTeks} kreditmu tidak hilang dan bisa dipakai lagi setelah diperpanjang.</span>
            <button className="btn-primary btn-sm ml-auto" onClick={() => picuGerbangLangganan()}>Lanjut Berlangganan</button>
          </div>
        )}
        <main className="min-w-0 flex-1 p-4 sm:p-6">{children}</main>
      </div>
      <GerbangLangganan saldo={kredit?.saldo ?? 0} />
    </div>
  );
}