'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import TemaToggle from './TemaToggle';
import GerbangLangganan, { picuGerbangLangganan } from './GerbangLangganan';
import { GRUP_SIDEBAR, TOOLS } from '@/lib/seed/tools.js';

export default function DashShell({ user, langganan, kredit, children }) {
  const path = usePathname();
  const router = useRouter();
  const [buka, setBuka] = useState(false);
  const [cari, setCari] = useState('');
  const admin = user?.role === 'admin';
  const berakhir = !admin && !!langganan?.sampai && new Date(langganan.sampai).getTime() < Date.now();
  const saldoTeks = admin ? '∞' : (kredit?.saldo ?? 0);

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
        <div className="sticky bottom-0 border-t border-line bg-card p-3">
          <div className="rounded-xl bg-brand-light p-3 dark:bg-blue-950">
            {admin && <p className="mb-1 inline-flex rounded px-1.5 py-0.5 text-[9px] font-black uppercase tracking-widest text-white bg-brand-gold">ADMIN</p>}
            <p className="text-xs font-semibold text-brand-blue">{langganan?.nama || 'Tanpa paket'} · {saldoTeks} kredit</p>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{admin ? 'Bebas langganan · bebas kredit' : `s.d. ${langganan?.sampai ? new Date(langganan.sampai).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '-'}`}</p>
            {!admin && <Link href="/dashboard/member/billing" className="mt-2 block text-center text-xs font-semibold text-brand-blue hover:underline">Top-up kredit</Link>}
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
            <div className="flex items-center gap-2 rounded-xl border border-line px-2 py-1">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-blue text-xs font-bold text-white">{user?.nama?.[0]?.toUpperCase() || 'U'}</span>
              <span className="hidden max-w-[120px] truncate text-xs font-semibold sm:block">{user?.nama}</span>
              <button onClick={keluar} className="text-xs text-muted-fg hover:text-red-600" title="Keluar">⎋</button>
            </div>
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