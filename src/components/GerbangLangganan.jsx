'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

// Gerbang langganan live mantrariset.com:
// Modal "Masa langganan berakhir" — dipicu saat generate ditolak, bukan soal kredit.
export function picuGerbangLangganan(pesan) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('gerbang-langganan', { detail: { pesan } }));
}

export default function GerbangLangganan({ saldo = 0 }) {
  const [buka, setBuka] = useState(false);
  const [pesan, setPesan] = useState('');

  useEffect(() => {
    const onGerbang = (e) => {
      setPesan(e?.detail?.pesan || '');
      setBuka(true);
    };
    window.addEventListener('gerbang-langganan', onGerbang);
    return () => window.removeEventListener('gerbang-langganan', onGerbang);
  }, []);

  if (!buka) return null;

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-black/50 p-4" onClick={() => setBuka(false)}>
      <div className="card w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
        <p className="text-lg font-bold text-amber-600">⏳ Masa langganan berakhir</p>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {pesan || `Masa aktifmu sudah berakhir — ini bukan soal kredit. Sisa ${saldo} kreditmu tidak hilang dan bisa dipakai lagi setelah diperpanjang.`}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href="/dashboard/member/billing" className="btn-primary btn-sm" onClick={() => setBuka(false)}>Lanjut Berlangganan</Link>
          <button className="btn-ghost btn-sm" onClick={() => setBuka(false)}>Nanti saja</button>
        </div>
      </div>
    </div>
  );
}
