'use client';
import { useRef, useState } from 'react';
import Ikon from '@/components/Ikon';
import { daftarPercakapanAction, tanyaAsistenAction } from '@/server/actions/asisten';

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
  const [riwayatBuka, setRiwayatBuka] = useState(false);
  const [riwayat, setRiwayat] = useState(null);
  const [memuatRiwayat, setMemuatRiwayat] = useState(false);
  const [pesan, setPesan] = useState([]);
  const [memuat, setMemuat] = useState(false);
  const siap = teks.trim().length > 0;

  function pakai(p) {
    setTeks('/' + p + ' ');
    ref.current?.focus();
  }

  // Tombol "Riwayat" (header): dahulu inert. Kini membuka daftar percakapan tersimpan.
  async function bukaRiwayat() {
    const buka = !riwayatBuka;
    setRiwayatBuka(buka);
    if (!buka) return;
    if (riwayat) return;
    setMemuatRiwayat(true);
    const r = await daftarPercakapanAction().catch(() => null);
    setRiwayat(r?.hasil ?? []);
    setMemuatRiwayat(false);
  }

  // Tombol "Kirim" + Enter: dahulu hanya mengubah state tombol. Kini benar-benar bertanya ke asisten.
  async function kirim() {
    const t = teks.trim();
    if (!t || memuat) return;
    setPesan((p) => [...p, { peran: 'user', teks: t }]);
    setTeks('');
    setMemuat(true);
    const r = await tanyaAsistenAction({ pesan: t }).catch(() => null);
    setMemuat(false);
    setPesan((p) => [...p, { peran: 'ai', teks: r?.ok ? String(r.jawab || '') : (r?.error || 'Gagal menghubungi asisten. Coba lagi.') }]);
    if (r?.ok) setRiwayat(null);
  }

  function kunci(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      kirim();
    }
  }

  return (
    <div className="flex flex-col overflow-hidden bg-card duration-300 animate-in fade-in -mx-3 -mb-3 h-[calc(100dvh_-_57px)] first:-mt-3 lg:-mx-5 lg:-mb-5 lg:h-[calc(100dvh_-_52px)] lg:first:-mt-5">
      <header className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-line px-4 lg:px-6">
        <div className="flex items-center gap-2.5">
          <img src="/logo-mantra.svg" alt="" className="size-6" />
          <span className="text-sm font-semibold text-brand-dark">AI Mantra Riset</span>
        </div>
        <div className="relative flex shrink-0 items-center gap-1">
          <button type="button" onClick={bukaRiwayat} className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-muted-fg transition-colors hover:bg-secondary hover:text-brand-dark"><Ikon nama="history" className="size-4" /> Riwayat</button>
          {riwayatBuka ? (
            <div className="absolute right-0 top-full z-30 mt-1 w-80 rounded-xl border border-line-kuat bg-card p-2 shadow-lg">
              <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-muted-fg">Percakapan tersimpan</p>
              {memuatRiwayat ? (
                <p className="px-2 py-3 text-sm text-muted-fg">Memuat riwayat…</p>
              ) : riwayat && riwayat.length ? (
                <ul className="max-h-72 divide-y divide-line/70 overflow-y-auto">
                  {riwayat.map((c) => (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setTeks(c.judul || '');
                          setRiwayatBuka(false);
                          ref.current?.focus();
                        }}
                        className="w-full rounded-md px-2 py-2 text-left text-sm text-brand-dark transition-colors hover:bg-secondary"
                      >
                        <span className="line-clamp-2">{c.judul || 'Percakapan tanpa judul'}</span>
                        <span className="mt-0.5 block text-[11px] text-muted-fg">{c.jumlah} pesan</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-2 py-3 text-sm text-muted-fg">Belum ada percakapan tersimpan. Mulai dengan menulis pesan atau memilih perintah di bawah.</p>
              )}
            </div>
          ) : null}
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
            {pesan.length ? (
              <div className="mb-3 max-h-[42vh] space-y-2.5 overflow-y-auto rounded-2xl border border-line bg-secondary/20 p-3">
                {pesan.map((m, i) => (
                  <div key={i} className={m.peran === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                    <p className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2 text-[14px] leading-relaxed ${m.peran === 'user' ? 'bg-brand-blue text-white' : 'border border-line-kuat bg-card text-brand-dark'}`}>{m.teks}</p>
                  </div>
                ))}
                {memuat ? <p className="pl-1 text-xs text-muted-fg">AI Mantra Riset sedang menjawab…</p> : null}
              </div>
            ) : null}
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
                  onKeyDown={kunci}
                />
              </div>
              <button type="button" onClick={kirim} disabled={!siap} aria-label="Kirim" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sel text-sel-fg transition-opacity hover:opacity-90 disabled:bg-line disabled:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark/30"><Ikon nama="arrow-up" className="size-4" /></button>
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
