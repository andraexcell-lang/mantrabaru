'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
  const [buka, setBuka] = useState(false);
  const [sempit, setSempit] = useState(false);
  const [gelap, setGelap] = useState(false);
  const admin = user?.role === 'admin';
  const berakhir = !admin && !!langganan?.sampai && new Date(langganan.sampai).getTime() < Date.now();
  const saldoTeks = admin ? '∞' : (kredit?.saldo ?? 0);

  function switchTema(next) {
    setGelap(next);
    document.documentElement.classList.toggle('dark', next);
    try { localStorage.setItem('mantra-tema', next ? 'dark' : 'light'); } catch {}
  }
  useEffect(() => {
    setGelap(document.documentElement.classList.contains('dark'));
    try { if (localStorage.getItem('mantra-laci-sempit') === '1') setSempit(true); } catch {}
  }, []);

  function rapatkan(next) {
    setSempit(next);
    try { localStorage.setItem('mantra-laci-sempit', next ? '1' : '0'); } catch {}
  }

  async function keluar() {
    try { await fetch('/api/auth/signout', { method: 'POST' }); } catch {}
    window.location.href = '/';
  }

  const NavLink = ({ t }) => {
    const aktif = path === t.href;
    return (
      <Link href={t.href} onClick={() => setBuka(false)} title={t.label}
        className={`group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition ${sempit ? 'lg:justify-center lg:px-0' : ''} ${aktif ? 'bg-brand-blue text-white shadow-lift' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}>
        <span className="w-5 shrink-0 text-center">{t.ikon}</span>
        <span className={`flex-1 truncate ${sempit ? 'lg:hidden' : ''}`}>{t.label}</span>
        {t.hot && <span className={`rounded px-1 text-[9px] font-bold ${sempit ? 'lg:hidden' : ''} ${aktif ? 'bg-white text-brand-blue' : 'bg-red-100 text-red-600'}`}>HOT</span>}
      </Link>
    );
  };

  return (
    <div className="flex min-h-screen bg-surface">
      {/* SIDEBAR (mr-laci — persis live: 260px, header h-14, bisa dirapatkan ke 72px) */}
      <aside className={`mr-laci fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col overflow-x-hidden overflow-y-auto scroll-thin border-r border-line bg-card transition-[width,transform] duration-300 ease-in-out lg:sticky lg:top-0 lg:h-dvh lg:translate-x-0 ${sempit ? 'lg:w-[72px]' : ''} ${buka ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className={`flex h-14 shrink-0 items-center gap-3 border-b border-line px-5 ${sempit ? 'lg:justify-center lg:px-0' : ''}`}>
          <Link href="/dashboard/member" className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-mantra.svg" alt="Mantra Riset" className="size-9 shrink-0" />
            <span className={`whitespace-nowrap font-heading text-brand-dark ${sempit ? 'lg:hidden' : ''}`}>Mantra<span className="text-brand-blue">Riset</span></span>
          </Link>
          <button type="button" onClick={() => rapatkan(!sempit)} aria-label={sempit ? 'Tampilkan menu' : 'Sembunyikan menu'} aria-expanded={!sempit} title={sempit ? 'Tampilkan menu' : 'Sembunyikan menu'}
            className="ml-auto hidden size-8 shrink-0 items-center justify-center rounded-lg text-muted-fg transition-colors hover:bg-slate-100 hover:text-brand-dark dark:hover:bg-slate-800 lg:flex">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
              <path d="m11 17-5-5 5-5" /><path d="m18 17-5-5 5-5" />
            </svg>
          </button>
        </div>
        <div className="flex-1 p-3">
          <Link href="/dashboard/member/proyek-baru" title="Proyek Baru" aria-label="Proyek Baru" className={`btn-primary mb-3 w-full btn-sm ${sempit ? 'lg:px-0' : ''}`}>{sempit ? '+' : '+ Proyek Baru'}</Link>
          {GRUP_SIDEBAR.map((g) => (
            <div key={g.id} className="mb-4">
              {g.label && <p className={`mb-1.5 px-3 text-[10px] font-bold uppercase tracking-widest text-muted-fg ${sempit ? 'lg:hidden' : ''}`}>{g.label}</p>}
              <nav className="space-y-0.5">
                {g.item.map((k) => TOOLS[k] && <NavLink key={k} t={TOOLS[k]} />)}
              </nav>
            </div>
          ))}
        </div>
        {/* Footer sidebar — persis live: Install App → Terang/Gelap → user + Keluar */}
        <div className={`sticky bottom-0 space-y-2 border-t border-line bg-card p-3 ${sempit ? 'lg:hidden' : ''}`}>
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
        {/* Bar atas — HANYA mobile (persis live: desktop tidak punya header) */}
        <div className="mr-bilah-atas flex h-14 items-center justify-between border-b border-line bg-card px-4 lg:hidden">
          <Link href="/dashboard/member" className="group flex items-center gap-2 transition-opacity hover:opacity-90">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-mantra.svg" alt="Mantra Riset" className="size-8 shrink-0" />
            <span className="font-heading font-bold tracking-tight text-brand-dark">Mantra Riset</span>
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Install App Mantra Riset" title="Install App Mantra Riset" onClick={() => toast('Buka menu browser → “Tambahkan ke layar utama”.', 'ok')}
              className="flex items-center gap-1 rounded-full bg-brand-blue px-2.5 py-1.5 text-[11px] font-bold text-white shadow-sm active:scale-95">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" />
              </svg>
              <span className="max-[399px]:sr-only">Install</span>
            </button>
            <Link href="/dashboard/member/billing" title="Sisa kredit AI" className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-500/20">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
                <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
              </svg>
              {saldoTeks} kredit
            </Link>
            <button aria-label="Menu" onClick={() => setBuka(true)} className="relative p-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6">
                <line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {berakhir && (
          <div className="flex flex-wrap items-center gap-3 border-b border-amber-300 bg-amber-50 px-4 py-2 text-xs text-amber-800 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
            <span className="font-semibold">Masa langganan berakhir.</span>
            <span>Masa aktifmu sudah berakhir — ini bukan soal kredit. Sisa {saldoTeks} kreditmu tidak hilang dan bisa dipakai lagi setelah diperpanjang.</span>
            <button className="btn-primary btn-sm ml-auto" onClick={() => picuGerbangLangganan()}>Lanjut Berlangganan</button>
          </div>
        )}

        <main className="min-w-0 flex-1 p-3 lg:p-5">{children}</main>
      </div>
      {/* Tombol apung — persis live */}
      <Link href="/dashboard/member/asisten" title="Tanya tentang proyek & akunmu" aria-label="Buka asisten"
        className="fixed bottom-20 right-4 z-40 flex size-12 items-center justify-center rounded-full bg-brand-blue text-white shadow-lg transition hover:brightness-110 lg:bottom-24 lg:right-6">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6">
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><path d="M12 17h.01" />
        </svg>
      </Link>
      <a href="https://wa.me/6285624948716?text=Halo%20Admin%20Mantra%20Riset%2C%20saya%20ingin%20bertanya." target="_blank" rel="noopener noreferrer"
        aria-label="Chat admin via WhatsApp" title="Chat admin via WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex size-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#1fbb57]">
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-6" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
      <GerbangLangganan saldo={kredit?.saldo ?? 0} />
    </div>
  );
}
