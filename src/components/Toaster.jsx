'use client';
import { useEffect, useState } from 'react';

export function toast(pesan, jenis = 'info') {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('mr-toast', { detail: { pesan, jenis, id: Date.now() + Math.random() } }));
}

export default function Toaster() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const on = (e) => {
      const it = e.detail;
      setItems((prev) => [...prev, it]);
      setTimeout(() => setItems((prev) => prev.filter((x) => x.id !== it.id)), 4200);
    };
    window.addEventListener('mr-toast', on);
    return () => window.removeEventListener('mr-toast', on);
  }, []);
  const warna = {
    info: 'border-brand-blue/30 bg-white dark:bg-slate-900',
    ok: 'border-emerald-300 bg-emerald-50 dark:bg-emerald-950',
    error: 'border-red-300 bg-red-50 dark:bg-red-950',
  };
  // PERSIS LIVE: landmark toaster shadcn — <section aria-label="Notifications alt+T" …> (kosong saat tak ada toast)
  return (
    <section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false">
      {items.length > 0 && (
        <div className="pointer-events-none fixed bottom-5 right-5 z-[100] flex w-[min(92vw,360px)] flex-col gap-2">
          {items.map((t) => (
            <div key={t.id} className={`pointer-events-auto animate-fade-up rounded-xl border px-4 py-3 text-sm shadow-soft ${warna[t.jenis] || warna.info}`}>
              {t.pesan}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
