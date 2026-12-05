'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { hapusProyekAction } from '@/server/actions/proyek';
import { toast } from '@/components/Toaster';
import { tanggal } from '@/lib/ui';

const WA_GRUP = 'https://chat.whatsapp.com/FuAdLyKq7hL7inJGUEBvHU';

function Ikon({ nama, className = 'size-4' }) {
  const p = {
    plus: <><path d="M5 12h14" /><path d="M12 5v14" /></>,
    bell: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    down: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></>,
    zap: <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />,
    book: <><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" /></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" x2="8" y1="13" y2="13" /><line x1="16" x2="8" y1="17" y2="17" /></>,
    clock: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>,
    trash: <><path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></>,
    x: <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>,
    arrow: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></>,
    wa: <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z" />,
  }[nama];
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">{p}</svg>
  );
}

const KARYA = [
  { href: '/dashboard/member/proyek-baru?jenis=skripsi', judul: 'Skripsi', sub: 'S1 · Bab 1–5 lengkap', bg: 'bg-brand-blue/10 text-brand-blue', pil: 'bg-brand-blue', ikon: 'file' },
  { href: '/dashboard/member/proyek-baru?jenis=tesis', judul: 'Tesis', sub: 'S2 · Analisis mendalam', bg: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300', pil: 'bg-indigo-600', ikon: 'file' },
  { href: '/dashboard/member/proyek-baru?jenis=disertasi', judul: 'Disertasi', sub: 'S3 · Kebaruan penelitian', bg: 'bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300', pil: 'bg-violet-600', ikon: 'file' },
  { href: '/dashboard/member/artikel-sinta', judul: 'Artikel Sinta', sub: 'Jurnal terakreditasi', bg: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300', pil: 'bg-amber-500', ikon: 'book' },
  { href: '/dashboard/member/artikel-scopus', judul: 'Artikel Scopus', sub: 'Jurnal internasional', bg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300', pil: 'bg-emerald-600', ikon: 'book' },
  { href: '/dashboard/member/karil', judul: 'Karil UT', sub: 'Artikel Karya Ilmiah UT', bg: 'bg-slate-50 text-slate-700 dark:bg-white/10 dark:text-slate-200', pil: 'bg-slate-700', ikon: 'file' },
];

export default function BerandaMember({ panggilan, nama, admin, saldo, paket, proyek }) {
  const router = useRouter();
  const [strip, setStrip] = useState(true);
  const [tab, setTab] = useState('semua');
  const [menu, setMenu] = useState(false);
  const [tanya, setTanya] = useState('');
  const [hapusId, setHapusId] = useState(null);
  const [sedangHapus, setSedangHapus] = useState(false);

  useEffect(() => {
    try { if (localStorage.getItem('mr-strip-hp') === '1') setStrip(false); } catch {}
  }, []);

  function tutupStrip() {
    setStrip(false);
    try { localStorage.setItem('mr-strip-hp', '1'); } catch {}
  }

  const terakhir = proyek[0] || null;
  const daftar = useMemo(() => {
    if (tab === 'skripsi') return proyek.filter((p) => /skripsi|tesis|disertasi/i.test(p.jenis || ''));
    if (tab === 'artikel') return proyek.filter((p) => /artikel|karil/i.test(p.jenis || ''));
    return proyek;
  }, [tab, proyek]);

  async function hapus() {
    setSedangHapus(true);
    const r = await hapusProyekAction({ id: hapusId });
    setSedangHapus(false);
    setHapusId(null);
    toast(r.ok ? r.pesan : r.error, r.ok ? 'ok' : 'error');
    router.refresh();
  }

  return (
    <>
      {/* Strip Install App — hanya HP (persis live) */}
      {strip && (
        <div className="mb-4 lg:hidden">
          <div className="relative overflow-hidden rounded-[1.15rem] bg-gradient-to-br from-brand-blue to-indigo-500 p-4 text-white shadow-md">
            <button type="button" aria-label="Tutup" onClick={tutupStrip} className="absolute right-3 top-3 rounded-full p-1 text-white/80 hover:bg-white/15">
              <Ikon nama="x" className="size-4" />
            </button>
            <div className="flex items-start gap-3 pr-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="size-12 shrink-0 rounded-2xl shadow-sm" src="/icon.svg" />
              <div className="min-w-0 space-y-1">
                <p className="font-semibold">Install App Mantra Riset</p>
                <p className="text-sm text-white/85">Buka Mantra Riset langsung dari layar utama HP-mu — tanpa Play Store, tanpa mengunduh berkas apa pun.</p>
              </div>
            </div>
            <div className="mt-3 text-sm">
              <button type="button" onClick={() => toast('Buka menu browser → “Tambahkan ke layar utama”.', 'ok')} className="inline-flex h-9 items-center justify-center gap-2 rounded-full bg-white px-4 text-[13px] font-bold text-brand-blue hover:bg-white/90">
                <Ikon nama="download" /> Install sekarang
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-5xl space-y-3">
        {/* Baris aksi kanan */}
        <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
          <Link href="/dashboard/member/proyek-baru" className="inline-flex h-9 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand-blue px-3.5 text-sm font-medium text-white sm:h-8 sm:px-3">
            <Ikon nama="plus" /> Proyek Baru
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Notifikasi" onClick={() => toast('Belum ada notifikasi baru.', 'ok')} className="relative rounded-full p-2 text-muted-fg hover:bg-slate-100 hover:text-brand-dark dark:hover:bg-slate-800">
              <Ikon nama="bell" className="size-5" />
              <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-red-500 ring-2 ring-surface" />
            </button>
            <div className="relative">
              <button type="button" onClick={() => setMenu((v) => !v)} aria-label="Menu akun" className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 hover:bg-slate-100 dark:hover:bg-slate-800">
                <span className="flex size-8 items-center justify-center rounded-full bg-brand-blue text-sm font-bold text-white">{(panggilan || nama || 'U')[0].toUpperCase()}</span>
                <span className="hidden max-w-[120px] truncate text-sm font-semibold text-brand-dark sm:inline">{panggilan || nama}</span>
              </button>
              {menu && (
                <div className="absolute right-0 top-11 z-20 w-44 rounded-xl border border-line bg-card p-1 shadow-soft" onMouseLeave={() => setMenu(false)}>
                  <Link href="/dashboard/member/settings" className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800">Pengaturan</Link>
                  <Link href="/dashboard/member/billing" className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800">Paket &amp; Billing</Link>
                  <form action="/api/auth/signout" method="post">
                    <button type="submit" className="block w-full rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40">Keluar</button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Kotak tanya AI */}
        <div className="cursor-text rounded-2xl border border-line bg-card p-2 pl-4 shadow-sm transition-shadow hover:shadow-md focus-within:border-brand-dark/40 focus-within:shadow-md">
          <form onSubmit={(e) => { e.preventDefault(); router.push(`/dashboard/member/asisten${tanya ? `?q=${encodeURIComponent(tanya)}` : ''}`); }} className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-mantra.svg" alt="" className="size-5 shrink-0" />
            <div className="relative min-w-0 flex-1">
              <input aria-label="Buka AI Mantra Riset" value={tanya} onChange={(e) => setTanya(e.target.value)} className="w-full bg-transparent py-1 pr-1 text-sm text-brand-dark outline-none" />
              {!tanya && (
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center overflow-hidden text-sm text-muted-fg">
                  <span className="truncate sm:hidden">Tanya AI, atau ketik / untuk mulai…</span>
                  <span className="hidden truncate sm:inline">Tanya AI Mantra Riset, atau ketik / untuk mulai membuat proyek…</span>
                </span>
              )}
            </div>
            <button type="submit" aria-label="Buka asisten" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-dark text-white transition-opacity hover:opacity-90">
              <Ikon nama="arrow" />
            </button>
          </form>
        </div>

        {/* Kartu terakhir dibuat + paket */}
        <div className="grid gap-2.5 lg:grid-cols-3">
          <div className="relative overflow-hidden rounded-xl border border-[#B9D4FF] bg-[#E7F1FF] p-3 dark:border-[#2C4370] dark:bg-[#14243F] lg:col-span-2">
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1 text-xs font-medium text-[#2563EB] dark:bg-[#1B2E52] dark:text-[#93B4FF]">
                <Ikon nama="clock" className="size-3.5" /> Terakhir dibuat
              </span>
              {terakhir ? (
                <>
                  <p className="mt-1.5 line-clamp-2 pr-0 font-heading text-base leading-snug text-brand-dark sm:pr-24">{terakhir.judul}</p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#C6DAF5] dark:bg-[#2A3A55]" role="progressbar" aria-valuenow={terakhir.progres} aria-valuemin="0" aria-valuemax="100" aria-label={`Kemajuan ${terakhir.progres} persen`}>
                      <div className="h-full rounded-full bg-brand-blue" style={{ width: `${terakhir.progres}%` }} />
                    </div>
                    <span className="shrink-0 text-xs font-semibold text-brand-dark">{terakhir.babSelesai}/{terakhir.totalBab} bab · {terakhir.progres}%</span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs text-[#7185A8] dark:text-muted-fg"><Ikon nama="clock" className="size-3.5" />Diperbarui {tanggal(terakhir.diperbarui)}</span>
                    <Link href={`/dashboard/member/studio/${terakhir.id}`} className="inline-flex h-8 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand-blue px-3 text-sm font-medium text-white">
                      Buka Proyek <Ikon nama="chevron" className="size-3.5" />
                    </Link>
                  </div>
                </>
              ) : (
                <>
                  <p className="mt-1.5 font-heading text-base leading-snug text-brand-dark">Belum ada proyek</p>
                  <p className="mt-1 text-xs text-[#7185A8] dark:text-muted-fg">Buat proyek pertamamu — struktur bab langsung tersusun.</p>
                  <div className="mt-2">
                    <Link href="/dashboard/member/proyek-baru" className="inline-flex h-8 items-center justify-center gap-2 rounded-full bg-brand-blue px-3 text-sm font-medium text-white">Proyek Baru <Ikon nama="chevron" className="size-3.5" /></Link>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-[#B9D4FF] bg-[#E7F1FF] p-3 dark:border-[#2C4370] dark:bg-[#14243F]">
            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-card text-brand-blue dark:bg-[#1B2E52]">
                <Ikon nama="zap" className="size-4" />
              </span>
              <div className="min-w-0">
                <p className="font-heading text-sm text-brand-dark">Paket {admin ? 'Admin' : (paket?.nama || 'Free')}</p>
                <p className="text-[11px] text-[#7185A8] dark:text-muted-fg">{admin ? 'Bebas kredit & langganan' : (paket ? paket.durasi : 'Tanpa langganan')}</p>
              </div>
            </div>
            <p className="mt-2.5 flex items-center gap-2 text-sm text-brand-dark">
              <Ikon nama="zap" className="size-4 text-brand-blue" />{admin ? '∞' : saldo} kredit tersisa
            </p>
            <Link href="/dashboard/member/billing" className="mt-2.5 flex h-8 w-full items-center justify-center gap-2 rounded-full border border-line bg-card px-5 py-2 text-sm font-medium text-brand-dark hover:bg-slate-50 dark:hover:bg-slate-800">
              Paket &amp; Billing <Ikon nama="chevron" className="size-3.5" />
            </Link>
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-t border-[#B9D4FF] pt-2.5 dark:border-[#2C4370]">
              <Link href="/dashboard/member/kredit" className="flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:underline"><Ikon nama="plus" className="size-3.5" /> Tambah Kredit</Link>
              <a href={WA_GRUP} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-semibold text-[#25D366] hover:underline"><Ikon nama="wa" className="size-3.5" /> Grup WA</a>
            </div>
          </div>
        </div>

        {/* Mulai buat karya */}
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <h2 className="font-heading text-[15px] text-brand-dark">Mulai buat karya</h2>
            <Link href="/dashboard/member/proyek" className="flex shrink-0 items-center gap-1 text-xs font-semibold text-muted-fg hover:text-brand-blue">
              <span className="sm:hidden">Lihat semua</span>
              <span className="hidden sm:inline">Pilih jenis karya sesuai kebutuhanmu</span>
              <Ikon nama="chevron" className="size-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-6">
            {KARYA.map((k) => (
              <Link key={k.judul} href={k.href}>
                <div className="flex h-full items-center gap-2 rounded-xl border-2 border-line bg-card p-2.5 shadow-soft transition-all hover:-translate-y-px hover:border-brand-blue/40">
                  <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${k.bg}`}>
                    <span className={`grid shrink-0 place-items-center rounded-full text-white ${k.pil}`} style={{ width: 22, height: 22 }}><Ikon nama={k.ikon} className="size-3" /></span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-heading text-sm leading-tight text-brand-dark">{k.judul}</h3>
                    <p className="mt-0.5 text-xs leading-snug text-muted-fg">{k.sub}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Pedoman Kampus */}
        <Link href="/dashboard/member/pedoman-kampus" className="block">
          <div className="flex items-center gap-3 rounded-xl border border-line bg-card p-3 shadow-soft transition-colors hover:border-brand-blue/40">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue"><Ikon nama="book" /></span>
            <div className="min-w-0 flex-1">
              <p className="font-heading text-sm text-brand-dark">Pedoman Kampus</p>
              <p className="text-xs leading-snug text-muted-fg">Lihat struktur bab &amp; format penulisan sesuai pedoman kampusmu, lalu buat proyek darinya.</p>
            </div>
            <Ikon nama="chevron" className="size-4 shrink-0 text-muted-fg" />
          </div>
        </Link>

        {/* Proyek terakhir */}
        <div className="rounded-xl border border-line bg-card shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
            <h2 className="font-heading text-[15px] text-brand-dark">Proyek terakhir</h2>
            <div className="flex items-center gap-1 rounded-lg bg-surface p-0.5">
              {[['semua', 'Semua'], ['skripsi', 'Skripsi'], ['artikel', 'Artikel']].map(([v, l]) => (
                <button key={v} type="button" aria-pressed={tab === v} onClick={() => setTab(v)} className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${tab === v ? 'bg-card text-brand-blue shadow-sm' : 'text-muted-fg hover:text-brand-dark'}`}>{l}</button>
              ))}
            </div>
          </div>
          <ul className="divide-y divide-line">
            {daftar.map((p) => (
              <li key={p.id} className="flex items-start gap-3 px-4 py-3 transition-colors hover:bg-surface sm:items-center">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                  <span className="grid shrink-0 place-items-center rounded-full bg-brand-blue text-white" style={{ width: 22, height: 22 }}><Ikon nama="file" className="size-3" /></span>
                </span>
                <Link href={`/dashboard/member/studio/${p.id}`} className="min-w-0 flex-1">
                  <p className="line-clamp-2 pr-2 text-sm font-semibold leading-snug text-brand-dark sm:line-clamp-none sm:truncate">{p.judul}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-blue/10 px-2.5 py-0.5 text-xs font-medium text-brand-blue">{p.jenis}</span>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-muted-fg dark:bg-slate-800">{p.jenjang}</span>
                    <span className="flex items-center gap-1 text-xs text-muted-fg"><Ikon nama="clock" className="size-3" /><span className="sr-only sm:not-sr-only">Diperbarui</span> {tanggal(p.diperbarui)}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 sm:hidden">
                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow={p.progres} aria-valuemin="0" aria-valuemax="100" aria-label={`Kemajuan ${p.progres} persen`}>
                      <div className="h-full rounded-full bg-brand-blue" style={{ width: `${p.progres}%` }} />
                    </div>
                    <span className="shrink-0 text-[11px] font-semibold tabular-nums text-muted-fg">{p.babSelesai}/{p.totalBab} bab · {p.progres}%</span>
                  </div>
                </Link>
                <div className="hidden w-40 shrink-0 sm:block">
                  <p className="text-right text-xs font-semibold text-muted-fg">{p.babSelesai}/{p.totalBab} bab</p>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow={p.progres} aria-valuemin="0" aria-valuemax="100" aria-label={`Kemajuan ${p.progres} persen`}>
                      <div className="h-full rounded-full bg-brand-blue" style={{ width: `${p.progres}%` }} />
                    </div>
                    <span className="w-9 shrink-0 text-right text-xs font-semibold text-brand-dark">{p.progres}%</span>
                  </div>
                </div>
                <button type="button" aria-label="Hapus proyek" onClick={() => setHapusId(p.id)} className="-mr-2 -mt-1 shrink-0 rounded-md p-2 text-muted-fg transition-colors hover:bg-red-500/10 hover:text-red-600 sm:m-0">
                  <Ikon nama="trash" />
                </button>
              </li>
            ))}
            {daftar.length === 0 && <li className="px-4 py-8 text-center text-sm text-muted-fg">Belum ada proyek di kategori ini.</li>}
          </ul>
        </div>
      </div>

      {/* Dialog hapus proyek */}
      {hapusId && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={() => !sedangHapus && setHapusId(null)}>
          <div className="w-full max-w-sm rounded-2xl border border-line bg-card p-5 shadow-lift" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-heading text-base text-brand-dark">Hapus proyek ini?</h3>
            <p className="mt-1 text-sm text-muted-fg">Proyek dipindahkan ke keranjang hapus dan masih bisa dipulihkan dari halaman Proyek Penelitian.</p>
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" className="btn-ghost btn-sm" onClick={() => setHapusId(null)} disabled={sedangHapus}>Batal</button>
              <button type="button" className="btn-sm rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white" onClick={hapus} disabled={sedangHapus}>{sedangHapus ? 'Menghapus…' : 'Hapus'}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}