'use client';

import { useEffect, useState } from 'react';

/**
 * StripInstall — banner "Install App Mantra Riset" di dasbor member.
 *
 * Mirip live: TIDAK dirender saat SSR (wrapper `mb-4 space-y-3 empty:hidden`
 * kosong pada HTML server). Banner baru muncul di klien setelah browser
 * mengirim event `beforeinstallprompt` (artinya aplikasi bisa dipasang).
 *
 * Aksi tombol ditangani komponen lain:
 *  - "Install sekarang" -> AksiGlobal (pasangPwa)
 *  - "Tutup"            -> MemberAksi (sembunyikan strip)
 */
export default function StripInstall() {
  const [tampil, setTampil] = useState(false);

  useEffect(() => {
    const onPrompt = (e) => {
      e.preventDefault();
      setTampil(true);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  if (!tampil) return null;

  return (
    <div className="rounded-card border-line bg-card shadow-soft mr-strip-hp relative overflow-hidden border-0 bg-gradient-to-br from-brand-blue to-indigo-500 p-4 text-white shadow-md">
      <button type="button" aria-label="Tutup" className="absolute right-3 top-3 rounded-full p-1 text-white/80 hover:bg-white/15">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x size-4">
          <path d="M18 6 6 18">
          </path>
          <path d="m6 6 12 12">
          </path>
        </svg>
      </button>
      <div className="flex items-start gap-3 pr-6">
        <img alt="" className="size-12 shrink-0 rounded-2xl shadow-sm" src="/pwa/ikon-192.png" />
        <div className="min-w-0 space-y-1">
          <p className="font-semibold">
            {"Install App Mantra Riset"}
          </p>
          <p className="text-sm text-white/85">
            {"Buka Mantra Riset langsung dari layar utama HP-mu — tanpa Play Store, tanpa mengunduh berkas apa pun."}
          </p>
        </div>
      </div>
      <div className="mt-3 space-y-3 text-sm">
        <div className="space-y-3">
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-full font-sans transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 h-9 px-4 text-[13px] gap-2 bg-white font-bold text-brand-blue hover:bg-white/90" type="button">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-download size-4">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4">
              </path>
              <polyline points="7 10 12 15 17 10">
              </polyline>
              <line x1="12" x2="12" y1="15" y2="3">
              </line>
            </svg>
            {" Install sekarang"}
          </button>
        </div>
      </div>
    </div>
  );
}
