'use client';
import { useState } from 'react';
import Ikon from '@/components/Ikon';
import { toast } from '@/components/Toaster';

const LANGKAH = [
  ['cloud-upload', 'Kirim naskah', 'Unggah .docx/.pdf atau pilih proyek Studio.'],
  ['user-check', 'Diperiksa tim', 'Tim pemeriksa Mantra Riset mengecek tingkat kemiripan naskahmu.'],
  ['file-check2', 'Terima laporan', 'Skor kemiripan + laporan PDF paling lambat 1×24 jam.'],
];

const TAB_BASE = 'flex flex-1 items-center justify-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition-colors ';
const TAB_ON = 'border-brand-blue text-brand-blue';
const TAB_OFF = 'border-transparent text-muted-fg hover:text-brand-dark';

export default function CekTurnitinLive() {
  const [tab, setTab] = useState('unggah');

  function pilihBerkas(e) {
    const f = e.target.files && e.target.files[0];
    if (f) toast(`Berkas “${f.name}” siap diperiksa.`, 'ok');
    e.target.value = '';
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-6">
        <div className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue"><Ikon nama="shield-check" className="size-6" /></span>
          <div>
            <h1 className="text-2xl font-heading text-brand-dark">Cek Plagiasi</h1>
            <p className="mt-1 text-sm leading-relaxed text-muted-fg">Naskahmu diperiksa langsung oleh tim pemeriksa Mantra Riset. Kamu menerima skor kemiripan beserta laporan lengkap dalam format PDF, dikirim lewat notifikasi dan email.</p>
          </div>
        </div>
        <ol className="grid gap-3 sm:grid-cols-3">
          {LANGKAH.map(([ikon, judul, isi], i) => (
            <li key={judul} className="rounded-xl border border-line bg-card p-4 shadow-soft">
              <div className="flex items-center gap-2">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-blue text-[11px] font-bold text-white">{i + 1}</span>
                <Ikon nama={ikon} className="size-4 shrink-0 text-brand-blue" />
                <p className="text-sm font-semibold text-brand-dark">{judul}</p>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-fg">{isi}</p>
            </li>
          ))}
        </ol>
        <dl className="grid grid-cols-3 divide-x divide-line rounded-xl border border-line bg-card text-center">
          <div className="px-3 py-3">
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted-fg">Biaya</dt>
            <dd className="mt-0.5 text-sm font-bold text-brand-dark"><span className="whitespace-nowrap">Rp&nbsp;22.500</span><span className="font-normal text-muted-fg"> atau </span>{45} kredit</dd>
          </div>
          <div className="px-3 py-3">
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted-fg">Waktu</dt>
            <dd className="mt-0.5 whitespace-nowrap text-sm font-bold text-brand-dark">≤ {24} jam</dd>
          </div>
          <div className="px-3 py-3">
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted-fg">Hasil</dt>
            <dd className="mt-0.5 text-sm font-bold text-brand-dark">Skor + PDF</dd>
          </div>
        </dl>
      </header>
      <div className="space-y-8">
        <div className="rounded-card border-kotak border-line bg-card shadow-soft overflow-hidden p-0">
          <div role="tablist" className="flex border-b border-line">
            <button type="button" role="tab" aria-selected={tab === 'unggah'} className={TAB_BASE + (tab === 'unggah' ? TAB_ON : TAB_OFF)} onClick={() => setTab('unggah')}><Ikon nama="cloud-upload" className="size-4" />{' '}Unggah berkas</button>
            <button type="button" role="tab" aria-selected={tab === 'studio'} className={TAB_BASE + (tab === 'studio' ? TAB_ON : TAB_OFF)} onClick={() => setTab('studio')}><Ikon nama="folder-open" className="size-4" />{' '}Proyek Studio</button>
          </div>
          <div className="space-y-6 p-5 sm:p-6">
            <div className="rounded-xl border-2 border-dashed transition-colors border-line hover:border-brand-blue/50">
              <input id="berkas-cek-plagiasi" type="file" accept=".docx,.doc,.pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/pdf" className="hidden" onChange={pilihBerkas} />
              <label htmlFor="berkas-cek-plagiasi" className="flex cursor-pointer flex-col items-center justify-center gap-2 px-4 py-10 text-center">
                <span className="flex size-12 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue"><Ikon nama="cloud-upload" className="size-6" /></span>
                <span className="text-sm font-semibold text-brand-dark">Seret naskah ke sini atau <span className="text-brand-blue">pilih berkas</span></span>
                <span className="text-xs text-muted-fg">{'.docx, .doc, atau .pdf'} · di atas {10} MB dikompres otomatis (maks. {50} MB)</span>
              </label>
            </div>
            <fieldset className="space-y-2">
              <legend className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-fg">Pengaturan pemeriksaan</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                <label className="flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors border-line hover:border-brand-blue/40">
                  <input type="checkbox" className="mt-0.5 size-4 shrink-0 accent-brand-blue" />
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-brand-dark"><Ikon nama="book-marked" className="size-3.5 text-brand-blue" />{' '}Kecualikan daftar pustaka</span>
                    <span className="mt-0.5 block text-xs text-muted-fg">Kecocokan di Daftar Pustaka tidak dihitung.</span>
                  </span>
                </label>
                <label className="flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors border-line hover:border-brand-blue/40">
                  <input type="checkbox" className="mt-0.5 size-4 shrink-0 accent-brand-blue" />
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-brand-dark"><Ikon nama="quote" className="size-3.5 text-brand-blue" />{' '}Kecualikan kutipan</span>
                    <span className="mt-0.5 block text-xs text-muted-fg">Teks di dalam tanda kutip tidak dihitung.</span>
                  </span>
                </label>
              </div>
            </fieldset>
            <fieldset className="space-y-2">
              <legend className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-fg">Cara bayar</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                <label className="flex items-start gap-3 rounded-lg border p-3 transition-colors cursor-pointer border-brand-blue bg-brand-blue/5">
                  <input type="radio" className="mt-0.5 size-4 shrink-0 accent-brand-blue" name="cara-bayar-cek" defaultChecked />
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-brand-dark"><Ikon nama="qr-code" className="size-3.5 text-brand-blue" />{' '}QRIS Rp&nbsp;22.500<span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">Lebih murah!</span></span>
                    <span className="mt-0.5 block text-xs text-muted-fg">Bayar sekali lewat e-wallet / m-banking</span>
                  </span>
                </label>
                <label className="flex items-start gap-3 rounded-lg border p-3 transition-colors cursor-not-allowed border-line opacity-60">
                  <input type="radio" disabled className="mt-0.5 size-4 shrink-0 accent-brand-blue" name="cara-bayar-cek" />
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-brand-dark"><Ikon nama="coins" className="size-3.5 text-brand-blue" />{' '}45 kredit</span>
                    <span className="mt-0.5 block text-xs text-muted-fg">Kredit tidak cukup (sisa 5)</span>
                  </span>
                </label>
              </div>
            </fieldset>
          </div>
          <div className="flex flex-col gap-3 border-t border-line bg-secondary/40 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-xs text-muted-fg">Naskah masuk antrean begitu pembayaran diterima. Bila tidak dapat diperiksa atau kamu membatalkan sebelum diproses, pembayaran diganti 45 kredit.</p>
            <button type="button" disabled className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-brand-blue/90 disabled:opacity-50"><Ikon nama="qr-code" className="size-4" /> Lanjut bayar QRIS · {'Rp\u00A022.500'}</button>
          </div>
        </div>
        <section>
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="font-heading text-lg text-brand-dark">Riwayat pemeriksaan</h2>
            <button type="button" className="inline-flex items-center gap-1.5 rounded-lg border border-line-kuat px-3 py-1.5 text-sm font-semibold text-brand-dark hover:bg-secondary disabled:opacity-60"><Ikon nama="refresh-cw" className="size-4" /> Perbarui</button>
          </div>
          <p className="rounded-md bg-secondary/60 p-4 text-sm text-muted-fg">Belum ada pemeriksaan. Kirim naskah di atas untuk memulai.</p>
        </section>
      </div>
    </div>
  );
}
