'use client';
import { useEffect, useState } from 'react';
import Ikon from './Ikon';

// Tema tampilan — PERSIS LIVE: role="radiogroup" dengan 2 tombol (Terang/Gelap).
// `label` menambah <span class="hidden sm:inline">Terang/Gelap</span> (dipakai di panel menu mobile).
export default function TemaToggle({ label = false, className = '' }) {
  const [gelap, setGelap] = useState(false);
  useEffect(() => {
    try { setGelap(document.documentElement.classList.contains('dark')); } catch {}
  }, []);
  const pilih = (next) => {
    setGelap(next);
    try {
      document.documentElement.classList.toggle('dark', next);
      localStorage.setItem('mantra-tema', next ? 'gelap' : 'terang');
    } catch {}
  };
  return (
    <div role="radiogroup" aria-label="Tema tampilan" className={`inline-flex items-center gap-0.5 rounded-chip border border-line-kuat bg-surface p-0.5 ${className}`}>
      <button type="button" role="radio" aria-checked={!gelap} title="Terang" onClick={() => pilih(false)}
        className={`flex items-center gap-1.5 rounded-chip px-2.5 py-1.5 text-xs font-semibold transition-colors ${gelap ? 'text-muted-fg hover:bg-card' : 'bg-sel text-sel-fg'}`}>
        <Ikon nama="sun" className="size-3.5 shrink-0" />
        {label ? <span className="hidden sm:inline">Terang</span> : null}
      </button>
      <button type="button" role="radio" aria-checked={gelap} title="Gelap" onClick={() => pilih(true)}
        className={`flex items-center gap-1.5 rounded-chip px-2.5 py-1.5 text-xs font-semibold transition-colors ${gelap ? 'bg-sel text-sel-fg' : 'text-muted-fg hover:bg-card'}`}>
        <Ikon nama="moon" className="size-3.5 shrink-0" />
        {label ? <span className="hidden sm:inline">Gelap</span> : null}
      </button>
    </div>
  );
}
