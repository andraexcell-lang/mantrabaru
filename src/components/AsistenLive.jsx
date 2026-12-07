'use client';
import { useRef, useState } from 'react';
import Ikon from '@/components/Ikon';

const PERINTAH = [
  ['judul', 'Buatkan 10 judul dari tema & metode'],
  ['skripsi', 'Mulai skripsi dari judul yang sudah kamu punya'],
  ['tesis', 'Mulai tesis dari judul yang sudah kamu punya'],
  ['disertasi', 'Mulai disertasi dari judul yang sudah kamu punya'],
  ['sinta', 'Mulai artikel jurnal Sinta dari judulmu'],
  ['scopus', 'Mulai artikel jurnal Scopus (Bahasa Inggris)'],
  ['parafrase', 'Parafrase teks langsung di chat (biaya dihitung meter)'],
  ['ppt', 'Unggah skripsi/proposal → jadi PPT, diunduh dari chat'],
  ['cari artikel', 'Cari artikel jurnal: tahun, indeks, asal'],
  ['kelayakan judul', 'Nilai kelayakan judulmu: skor, kekuatan, celah — gratis'],
];

export default function AsistenLive() {
  const ref = useRef(null);
  const [teks, setTeks] = useState('');
  const siap = teks.trim().length > 0;

  function pakai(p) {
    setTeks('/' + p + ' ');
    ref.current?.focus();
  }

  return (
    <div className="flex flex-col overflow-hidden bg-card duration-300 animate-in fade-in -mx-3 -mb-3 h-[calc(100dvh_-_57px)] first:-mt-3 lg:-mx-5 lg:-mb-5 lg:h-[calc(100dvh_-_52px)] lg:first:-mt-5">
      <header className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-line px-4 lg:px-6">
        <div className="flex items-center gap-2.5">
          <img src="/logo-mantra.svg" alt="" className="size-6" />
          <span className="text-sm font-semibold text-brand-dark">AI Mantra Riset</span>
        </div>
        <div className="relative flex shrink-0 items-center gap-1">
          <button type="button" className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-muted-fg transition-colors hover:bg-secondary hover:text-brand-dark"><Ikon nama="history" className="size-4" /> Riwayat</button>
        </div>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-4 py-8">
        <div className="w-full max-w-3xl">
          <div className="mb-7 text-center">
            <img src="/logo-mantra.svg" alt="" className="mx-auto mb-4 size-10" />
            <h1 className="font-heading text-2xl text-brand-dark">Apa yang ingin kamu kerjakan?</h1>
            <p className="mt-1.5 text-[15px] text-muted-fg">Saya bisa menyusun judul, lalu memandu sampai proyeknya siap ditulis.</p>
          </div>

          <div className="relative">
            <div className="flex items-end gap-2 rounded-2xl border border-line-kuat bg-card p-2 pl-4 shadow-sm transition-shadow focus-within:border-brand-dark/40 focus-within:shadow-md">
              <div className="relative min-w-0 flex-1">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden whitespace-pre-wrap break-words py-1.5 text-[15px] leading-6 text-brand-dark"><span></span></div>
                <textarea
                  ref={ref}
                  spellCheck="false"
                  rows={1}
                  placeholder="Tulis pesan, atau ketik / untuk perintah"
                  className="relative max-h-48 min-h-[28px] w-full resize-none bg-transparent py-1.5 text-[15px] leading-6 text-transparent caret-brand-dark outline-none placeholder:text-muted focus-visible:ring-0 focus-visible:ring-offset-0"
                  value={teks}
                  onChange={(e) => setTeks(e.target.value)}
                />
              </div>
              <button type="button" disabled={!siap} aria-label="Kirim" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sel text-sel-fg transition-opacity hover:opacity-90 disabled:bg-line disabled:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark/30"><Ikon nama="arrow-up" className="size-4" /></button>
            </div>
            <p className="mt-2 text-center text-[11px] text-muted">Enter untuk kirim · Shift+Enter baris baru · <kbd className="font-mono">/</kbd> untuk perintah</p>
          </div>

          <div className="mx-auto mt-6 grid max-w-2xl grid-cols-1 gap-2 sm:grid-cols-2">
            {PERINTAH.map(([p, ket]) => (
              <button key={p} type="button" onClick={() => pakai(p)} className="flex items-baseline gap-2 rounded-xl border border-line-kuat px-3.5 py-2 text-left text-[13px] transition-colors hover:bg-secondary">
                <span className="shrink-0 font-medium text-brand-blue">{'/'}{p}</span>
                <span className="min-w-0 truncate text-muted-fg">{ket}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
