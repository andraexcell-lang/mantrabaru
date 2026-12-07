'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// Gerbang langganan live mantrariset.com — modal "Masa langganan berakhir".
// Markup di bawah disalin byte-per-byte dari capture live (docs/live-capture, 2026-12-05):
//   .fixed inset-0 z-[60] > .relative w-full max-w-md … (kepala brand-dark + 3 poin + 2 tombol)
// Modal tampil bila prop `terbuka` true (kasus per-proyek, lihat db.gerbangProyek) atau saat
// dipicu manual lewat picuGerbangLangganan() ketika aksi ditolak karena langganan berakhir.
export function picuGerbangLangganan(pesan) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('gerbang-langganan', { detail: { pesan } }));
}

const SPARKLES = (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles mt-0.5 size-4 shrink-0 text-ai"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" /><path d="M20 3v4" /><path d="M22 5h-4" /><path d="M4 17v2" /><path d="M5 18H3" /></svg>
);

export default function GerbangLangganan({ saldo = 0, terbuka = false }) {
  const router = useRouter();
  const [buka, setBuka] = useState(false);
  const [pesan, setPesan] = useState('');
  const [sembunyi, setSembunyi] = useState(false);

  useEffect(() => {
    const onGerbang = (e) => {
      setPesan(e?.detail?.pesan || '');
      setBuka(true);
      setSembunyi(false);
    };
    window.addEventListener('gerbang-langganan', onGerbang);
    return () => window.removeEventListener('gerbang-langganan', onGerbang);
  }, []);

  const tampil = (terbuka || buka) && !sembunyi;
  if (!tampil) return null;

  const teks = pesan || `Masa aktifmu sudah berakhir — ini bukan soal kredit. Sisa ${saldo} kreditmu tidak hilang dan bisa dipakai lagi setelah diperpanjang.`;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-md overflow-hidden rounded-card bg-card shadow-soft-lg">
        <button aria-label="Tutup" onClick={() => setSembunyi(true)} className="absolute right-3 top-3 rounded-full p-1 text-muted-fg transition hover:bg-secondary hover:text-brand-dark">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x size-4"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
        </button>
        <div className="bg-brand-dark px-6 py-7 text-center text-white">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-white/15">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap size-6"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" /></svg>
          </div>
          <h3 className="mt-3 font-heading text-xl">Masa langganan berakhir</h3>
          <p className="mx-auto mt-1.5 max-w-xs text-sm text-white/85">{teks}</p>
        </div>
        <div className="space-y-4 p-6">
          <ul className="space-y-2">
            <li className="flex items-start gap-2 text-sm text-brand-dark">{SPARKLES}{' Pilih paket berlangganan — kredit langsung terisi'}</li>
            <li className="flex items-start gap-2 text-sm text-brand-dark">{SPARKLES}{' Pembayaran QRIS — paket aktif otomatis'}</li>
            <li className="flex items-start gap-2 text-sm text-brand-dark">{SPARKLES}{' Pekerjaanmu tersimpan, tidak perlu mengulang'}</li>
          </ul>
          <button onClick={() => router.push('/dashboard/member/billing')} className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 bg-brand-blue text-white hover:bg-brand-blue/90 h-12 px-7 text-base w-full">
            {'Lanjut Berlangganan '}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right size-4"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
          </button>
          <button onClick={() => setSembunyi(true)} className="w-full text-center text-xs font-semibold text-muted hover:underline">Nanti saja</button>
        </div>
      </div>
    </div>
  );
}
