'use client';
import { Fragment, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import GerbangLangganan from './GerbangLangganan';
import { toast } from '@/components/Toaster';
import { GRUP_SIDEBAR, TOOLS } from '@/lib/seed/tools.js';
import Ikon from './Ikon';
import AsistenPanel from './AsistenPanel';
import WhatsAppBubble from './WhatsAppBubble';
import InfoUpdateModal from './InfoUpdateModal';
import NavBawahAplikasi from './NavBawahAplikasi';

// Keyframes panel (persis live: <style> adalah simpul teks PERTAMA di dalam wrapper).
const CSS_MR_API = `
@keyframes mr-api-nyala{0%,100%{transform:translateY(0) scale(1) rotate(-4deg);filter:drop-shadow(0 0 2px rgba(255,122,0,.55))}
25%{transform:translateY(-1px) scale(1.14) rotate(4deg);filter:drop-shadow(0 0 6px rgba(255,88,0,.9))}
50%{transform:translateY(0) scale(.95) rotate(-2deg);filter:drop-shadow(0 0 3px rgba(255,170,0,.6))}
75%{transform:translateY(-1.5px) scale(1.09) rotate(3deg);filter:drop-shadow(0 0 7px rgba(255,64,0,.95))}}
@keyframes mr-api-kilau{0%{transform:translateX(-140%) skewX(-20deg)}55%,100%{transform:translateX(420%) skewX(-20deg)}}
@keyframes mr-api-denyut{0%,100%{box-shadow:0 0 0 0 rgba(255,106,0,0)}50%{box-shadow:0 0 0 3px rgba(255,106,0,.16),0 0 14px rgba(255,106,0,.18)}}
@keyframes mr-api-lencana{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
.mr-api-ikon{display:inline-block;transform-origin:50% 90%;animation:mr-api-nyala 1.3s ease-in-out infinite}
.mr-api-kilau{animation:mr-api-kilau 3.8s ease-in-out infinite}
.mr-api-menu{animation:mr-api-denyut 2.6s ease-in-out infinite}
.mr-api-lencana{background-image:linear-gradient(90deg,#ff7a00,#ff3d2e,#ffb000,#ff7a00);background-size:300% 100%;animation:mr-api-lencana 3s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.mr-api-ikon,.mr-api-kilau,.mr-api-menu,.mr-api-lencana{animation:none!important}.mr-api-kilau{display:none}}
`;

// Peta ikon lucide untuk item sidebar (nama persis live).
const IKON_LUCIDE = {
  dashboard: 'house',
  'dosen-ai': 'message-circle-question',
  drillbit: 'shield-check',
  proyek: 'file-text',
  'pedoman-kampus': 'landmark',
  brainstorming: 'lightbulb',
  'kelayakan-judul': 'award',
  novelty: 'telescope',
  citation: 'search',
  'cari-ebook': 'book-open',
  'olah-data': 'chart-column',
  ppt: 'presentation',
  custom: 'upload',
  sidang: 'gavel',
  'verifikasi-referensi': 'book-check',
  revisi: 'flask-conical',
  rapihkan: 'wand-sparkles',
  parafrase: 'quote',
  penulisan: 'clipboard-list',
  word: 'file-pen-line',
  tutorial: 'circle-play',
  pembelajaran: 'graduation-cap',
  kredit: 'wallet',
  billing: 'credit-card',
  affiliate: 'gift',
  settings: 'settings',
};

const KLS_ITEM = 'flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors text-muted-fg hover:bg-secondary hover:text-brand-dark';
const KLS_AKTIF = 'flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors bg-brand-blue/10 text-brand-blue';
const KLS_HOT = 'flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary hover:text-brand-dark relative overflow-hidden mr-api-menu bg-gradient-to-r from-orange-500/[0.09] via-amber-400/[0.05] to-transparent text-brand-dark ring-1 ring-orange-400/30';
// Saat halaman /turnitin dibuka, item HOT memakai gaya aktif (tanpa kilau/gradient/ring).
const KLS_HOT_AKTIF = 'flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors bg-brand-blue/10 text-brand-blue relative overflow-hidden';
const KLS_LABEL = 'whitespace-nowrap transition-[opacity,transform] duration-200 ease-in-out';
const KLS_GRUP = 'px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-muted whitespace-nowrap transition-[opacity,transform] duration-200 ease-in-out';
// Tambahan saat laci dirapatkan (persis live): label disembunyikan.
const KLS_SEMBUNYI = ' lg:pointer-events-none lg:-translate-x-1 lg:opacity-0';

// Semua ikon lucide (termasuk house, award, telescope, clipboard-list, wallet,
// credit-card, settings, sun, moon, log-out, panel-left-close) kini tinggal di
// src/components/Ikon.jsx — tidak ada lagi salinan svg inline di sini.

// Ikon Grup Diskusi (bukan lucide, path verbatim dari live).
function IkonKomunitas({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="7.5" r="3" />
      <path d="M6.5 20v-1a4 4 0 0 1 4-4h3a4 4 0 0 1 4 4v1" />
      <circle cx="5" cy="9" r="2" />
      <path d="M1.5 18v-.5A3 3 0 0 1 4.5 14.5H6" />
      <circle cx="19" cy="9" r="2" />
      <path d="M22.5 18v-.5a3 3 0 0 0-3-3H18" />
    </svg>
  );
}

// Presence SSR: titik hijau + lencana "N online" (persis markup live).
const KLS_TITIK_ONLINE = 'absolute -right-0.5 -top-0.5 flex size-2.5';
const KLS_TITIK_DENYUT = 'absolute inline-flex size-full animate-ping rounded-full bg-[#25d366] opacity-60';
const KLS_TITIK_INTI = 'relative inline-flex size-2.5 rounded-full bg-[#25d366] ring-2 ring-card';
const KLS_LENCANA_ONLINE = 'ml-auto shrink-0 rounded-full bg-[#25d366]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#128c4a] dark:text-[#25d366] whitespace-nowrap transition-[opacity,transform] duration-200 ease-in-out';
const teksOnline = (n) => `${n} orang sedang online di Grup Diskusi`;

function TitikOnline() {
  return (
    <span className={KLS_TITIK_ONLINE}>
      <span className={KLS_TITIK_DENYUT} />
      <span className={KLS_TITIK_INTI} />
    </span>
  );
}

// Bilah atas mobile: titik presence TANPA denyut (markup live: right-0 top-0).
function TitikBilah() {
  return <span className="absolute right-0 top-0 size-2.5 rounded-full bg-[#25d366] ring-2 ring-card" />;
}

// Ikon non-lucide (img/grup diskusi) persis live.
function IkonItem({ nama }) {
  if (nama === 'asisten') {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src="/logo-mantra.svg" alt="" className="size-5 shrink-0" />;
  }
  if (nama === 'karil') {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src="/ut/logo.png" alt="" className="object-contain size-5 shrink-0" />;
  }
  if (nama === 'komunitas') return <IkonKomunitas className="size-5 shrink-0" />;
  return <Ikon nama={IKON_LUCIDE[nama] || nama} className="size-5 shrink-0" />;
}

function ItemSidebar({ nama, path, onPilih, sempit, online = 0 }) {
  const t = TOOLS[nama];
  if (!t) return null;
  const klsLabel = sempit ? KLS_LABEL + KLS_SEMBUNYI : KLS_LABEL;
  // Live: hanya item Grup Diskusi yang punya indikator presence.
  const adaOnline = nama === 'komunitas' && online > 0;
  // Prefix-aware (live: sub-rute ikut aktif) + alias Proyek untuk artikel/tuton/proyek-baru/studio.
  const aktif =
    path === t.href ||
    (t.href !== '/dashboard/member' && !!path && path.startsWith(`${t.href}/`)) ||
    (t.href === '/dashboard/member/proyek' &&
      !!path &&
      (path === '/dashboard/member/proyek-baru' ||
        path.startsWith('/dashboard/member/artikel-') ||
        path.startsWith('/dashboard/member/tuton') ||
        path.startsWith('/dashboard/member/studio')));
  if (nama === 'turnitin') {
    return (
      <Link href={t.href} onClick={onPilih} title={sempit ? t.label : undefined} className={aktif ? KLS_HOT_AKTIF : KLS_HOT}>
        {!aktif && <span aria-hidden="true" className="mr-api-kilau pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/70 to-transparent dark:via-white/20" />}
        <span className="relative shrink-0">
          <Ikon nama="shield-check" className={aktif ? 'size-5' : 'size-5 text-orange-500'} />
          {sempit && <span aria-hidden="true" className="mr-api-ikon absolute -right-2 -top-2 hidden text-[11px] leading-none lg:inline-block">🔥</span>}
        </span>
        <span className={klsLabel}>{t.label}</span>
        <span className={`relative ml-auto flex shrink-0 items-center gap-1 whitespace-nowrap transition-[opacity,transform] duration-200 ease-in-out${sempit ? KLS_SEMBUNYI : ''}`}>
          <span aria-hidden="true" className="mr-api-ikon text-[16px] leading-none">🔥</span>
          <span className="mr-api-lencana rounded-full px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide text-white shadow-sm">HOT</span>
        </span>
      </Link>
    );
  }
  return (
    <Link
      href={t.href}
      onClick={onPilih}
      title={sempit ? t.label : adaOnline ? `${t.label} - ${teksOnline(online)}` : undefined}
      className={aktif ? KLS_AKTIF : KLS_ITEM}
    >
      {adaOnline ? (
        <span className="relative shrink-0">
          <IkonKomunitas className="size-5" />
          <TitikOnline />
        </span>
      ) : (
        <IkonItem nama={nama} />
      )}
      <span className={klsLabel}>{t.label}</span>
      {adaOnline && <span className={KLS_LENCANA_ONLINE + (sempit ? KLS_SEMBUNYI : '')}>{`${online} online`}</span>}
    </Link>
  );
}

export default function DashShell({ user, langganan, kredit, info, online = 0, gerbangProyek = [], children }) {
  const path = usePathname();
  const [buka, setBuka] = useState(false);
  // Live: halaman studio memakai laci TERAPAT (rail lg:w-[72px]) sejak render pertama.
  const [sempit, setSempit] = useState(() => !!path?.startsWith('/dashboard/member/studio'));
  const [gelap, setGelap] = useState(false);
  const admin = user?.role === 'admin';
  const saldoTeks = admin ? '∞' : (kredit?.saldo ?? 0);
  // Gerbang langganan per-proyek (live: modal "Masa langganan berakhir" hanya pada proyek tertentu).
  const idStudio = (path || '').match(/^\/dashboard\/member\/studio\/([^/?#]+)/)?.[1] || null;
  const gerbang = !!idStudio && gerbangProyek.includes(decodeURIComponent(idStudio));
  // Bilah atas desktop hanya ada di semua halaman dashboard KECUALI beranda & studio (live).
  const adaBilahDesktop = !!path && path !== '/dashboard/member' && !path.startsWith('/dashboard/member/studio');
  const inisial = (user?.nama || '').trim().charAt(0).toUpperCase();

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

  const tutupDrawer = () => setBuka(false);

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-surface lg:flex-row">
      <style dangerouslySetInnerHTML={{ __html: CSS_MR_API }} />
      {/* Bilah atas — HANYA mobile */}
      <div className="mr-bilah-atas flex h-14 items-center justify-between border-b border-line bg-card px-4 lg:hidden">
        <Link href="/dashboard/member" className="group flex items-center gap-2 transition-opacity hover:opacity-90">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-mantra.svg" alt="Mantra Riset" className="size-8 shrink-0" />
          <span className="font-heading font-bold tracking-tight text-brand-dark">Mantra Riset</span>
        </Link>
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Install App Mantra Riset" title="Install App Mantra Riset" onClick={() => toast('Buka menu browser → “Tambahkan ke layar utama”.', 'ok')} className="flex items-center gap-1 rounded-full bg-brand-blue px-2.5 py-1.5 text-[11px] font-bold text-white shadow-sm active:scale-95">
            <Ikon nama="download" className="size-3.5" />
            <span className="max-[399px]:sr-only">Install</span>
          </button>
          <Link href="/dashboard/member/billing" title="Sisa kredit AI" className="inline-flex items-center gap-1.5 rounded-chip px-3 py-1.5 text-xs font-semibold transition-colors bg-danger/10 text-danger hover:bg-danger/20">
            <Ikon nama="zap" className="size-3.5" />
            {`${saldoTeks} kredit`}
          </Link>
          <button aria-label={online > 0 ? `Menu - ${teksOnline(online)}` : 'Menu'} onClick={() => setBuka(true)} className="relative p-1">
            <Ikon nama="menu" className="size-6" />
            {online > 0 && <TitikBilah />}
          </button>
        </div>
      </div>

      {/* SIDEBAR */}
      <aside className={`mr-laci fixed inset-y-0 left-0 z-40 w-[260px] flex-col overflow-x-hidden border-r border-line bg-card transition-[width,transform] duration-300 ease-in-out lg:sticky lg:top-0 lg:h-dvh lg:self-start lg:flex lg:translate-x-0 ${buka ? 'flex translate-x-0' : 'hidden -translate-x-full'} ${sempit ? 'lg:w-[72px]' : 'lg:w-[260px]'}`}>
        {sempit ? (
          <div className="flex h-14 items-center border-b border-line lg:justify-center lg:px-0">
            <button onClick={() => rapatkan(false)} aria-label="Tampilkan menu" aria-expanded="false" title="Tampilkan menu" className="hidden size-9 items-center justify-center rounded-lg text-brand-dark transition-colors hover:bg-secondary lg:flex">
              <Ikon nama="menu" className="size-5" />
            </button>
            <span className="flex items-center gap-3 lg:hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-mantra.svg" alt="Mantra Riset" className="size-9 shrink-0" />
              <span className="whitespace-nowrap font-heading text-brand-dark">Mantra<span className="text-brand-blue">Riset</span></span>
            </span>
            <button onClick={() => rapatkan(false)} aria-label="Sembunyikan menu" aria-expanded="true" title="Sembunyikan menu" className="ml-auto hidden size-8 shrink-0 items-center justify-center rounded-lg text-muted-fg transition-colors hover:bg-secondary hover:text-brand-dark lg:hidden">
              <Ikon nama="panel-left-close" className="size-5" />
            </button>
            <button type="button" onClick={tutupDrawer} aria-label="Tutup menu" className="ml-auto flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-fg transition-colors hover:bg-secondary hover:text-brand-dark lg:hidden">
              <Ikon nama="x" className="size-5" />
            </button>
          </div>
        ) : (
        <div className="flex h-14 items-center border-b border-line gap-3 px-5">
          <span className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-mantra.svg" alt="Mantra Riset" className="size-9 shrink-0" />
            <span className="whitespace-nowrap font-heading text-brand-dark">Mantra<span className="text-brand-blue">Riset</span></span>
          </span>
          <button onClick={() => rapatkan(!sempit)} aria-label="Sembunyikan menu" aria-expanded="true" title="Sembunyikan menu" className="ml-auto hidden size-8 shrink-0 items-center justify-center rounded-lg text-muted-fg transition-colors hover:bg-secondary hover:text-brand-dark lg:flex">
            <Ikon nama="panel-left-close" className="size-5" />
          </button>
          <button type="button" onClick={tutupDrawer} aria-label="Tutup menu" className="ml-auto flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-fg transition-colors hover:bg-secondary hover:text-brand-dark lg:hidden">
            <Ikon nama="x" className="size-5" />
          </button>
        </div>
        )}

        <nav className="flex-1 space-y-1 overflow-y-auto overflow-x-hidden p-3">
          {GRUP_SIDEBAR.map((g) => (
            g.label ? (
              <div key={g.id} className="pt-4 first:pt-0">
                <p className={sempit ? KLS_GRUP + KLS_SEMBUNYI + ' lg:hidden' : KLS_GRUP}>{g.label}</p>
                {sempit && <div className="mx-3 mb-2 hidden border-t border-line lg:block" />}
                <div className="space-y-1">
                  {g.item.map((k) => <ItemSidebar key={k} nama={k} path={path} onPilih={tutupDrawer} sempit={sempit} online={online} />)}
                </div>
              </div>
            ) : (
              <Fragment key={g.id}>
                {g.item.map((k) => <ItemSidebar key={k} nama={k} path={path} onPilih={tutupDrawer} sempit={sempit} online={online} />)}
              </Fragment>
            )
          ))}
        </nav>

        {/* Footer sidebar: Install App → Tema → user + Keluar */}
        <div className="border-t border-line p-3">
          <div className="mb-3 empty:hidden">
            <button type="button" title="Install App Mantra Riset" onClick={() => toast('Buka menu browser → “Tambahkan ke layar utama”.', 'ok')} className={`group flex w-full items-center gap-2.5 rounded-xl bg-gradient-to-r from-brand-blue to-indigo-500 px-3 py-2.5 text-left text-sm font-semibold text-white shadow-sm transition hover:brightness-110 active:scale-[0.99]${sempit ? ' lg:justify-center lg:px-0' : ''}`}>
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white/20">
                <Ikon nama="download" className="size-4" />
              </span>
              <span className={`min-w-0 leading-tight${sempit ? ' lg:hidden' : ''}`}>Install App Mantra Riset<span className="block text-[11px] font-normal text-white/80">Buka cepat dari layar utama</span></span>
            </button>
          </div>
          {!sempit && (
          <div className="mb-3 px-1">
            <div role="radiogroup" aria-label="Tema tampilan" className="inline-flex items-center gap-0.5 rounded-chip border border-line-kuat bg-surface p-0.5">
              <button type="button" role="radio" aria-checked={!gelap} title="Terang" onClick={() => switchTema(false)} className={`flex items-center gap-1.5 rounded-chip px-2.5 py-1.5 text-xs font-semibold transition-colors ${!gelap ? 'bg-sel text-sel-fg' : 'text-muted-fg hover:bg-card'}`}>
                <Ikon nama="sun" className="size-3.5 shrink-0" />
                <span className="hidden sm:inline">Terang</span>
              </button>
              <button type="button" role="radio" aria-checked={gelap} title="Gelap" onClick={() => switchTema(true)} className={`flex items-center gap-1.5 rounded-chip px-2.5 py-1.5 text-xs font-semibold transition-colors ${gelap ? 'bg-sel text-sel-fg' : 'text-muted-fg hover:bg-card'}`}>
                <Ikon nama="moon" className="size-3.5 shrink-0" />
                <span className="hidden sm:inline">Gelap</span>
              </button>
            </div>
          </div>
          )}
          <p className={`mb-2 truncate px-3 text-xs text-muted ${sempit ? KLS_LABEL + KLS_SEMBUNYI : KLS_LABEL}`}>{user?.nama}</p>
          <form onSubmit={(e) => { e.preventDefault(); keluar(); }} action="" encType="multipart/form-data" method="POST">
            <input type="hidden" name="$ACTION_ID_00c8417e45c6ae1f043530971f26b011544bdb74a6" />
            <button type="submit" title="Keluar" className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm font-semibold text-muted-fg transition-colors hover:bg-danger/10 hover:text-danger">
              <Ikon nama="log-out" className="size-5 shrink-0" />
              <span className={sempit ? KLS_LABEL + KLS_SEMBUNYI : KLS_LABEL}>Keluar</span>
            </button>
          </form>
        </div>
      </aside>

      {buka && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={tutupDrawer} />}

      {/* Kolom utama */}
      <div className="flex min-w-0 flex-1 flex-col">
        {adaBilahDesktop && (
          <header className="hidden h-[52px] items-center justify-end gap-2 border-b border-line bg-surface px-5 lg:flex">
            <div className="flex items-center gap-2">
              <div className="relative">
                <button className="relative rounded-full p-2 text-muted-fg hover:bg-secondary hover:text-brand-dark" aria-label="Notifikasi">
                  <Ikon nama="bell" className="size-5" />
                  <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-danger ring-2 ring-surface"></span>
                </button>
              </div>
              <div className="relative">
                <button className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 hover:bg-secondary" aria-label="Menu akun">
                  <span className="flex size-8 items-center justify-center rounded-full bg-brand-blue text-sm font-bold text-white">{inisial}</span>
                  <span className="hidden max-w-[120px] truncate text-sm font-semibold text-brand-dark sm:inline">{user?.nama || ''}</span>
                </button>
              </div>
            </div>
          </header>
        )}
        <main className="flex-1 p-3 lg:p-5">{children}</main>
      </div>

      {/* Apung + modal info (persis live) */}
      <AsistenPanel />
      <WhatsAppBubble nomor="6285624948716" text="Halo Admin Mantra Riset, saya ingin bertanya." />
      <InfoUpdateModal info={info} />
      <GerbangLangganan saldo={kredit?.saldo ?? 0} terbuka={gerbang} />
      {/* Nav bawah: hanya tampil saat PWA terpasang (display-mode: standalone) */}
      <NavBawahAplikasi />
    </div>
  );
}
