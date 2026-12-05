'use client';
import { useEffect, useState } from 'react';

export default function TemaToggle({ className = '' }) {
  const [gelap, setGelap] = useState(false);
  useEffect(() => setGelap(document.documentElement.classList.contains('dark')), []);
  const toggle = () => {
    const next = !gelap;
    setGelap(next);
    document.documentElement.classList.toggle('dark', next);
    try { localStorage.setItem('mantra-tema', next ? 'dark' : 'light'); } catch {}
  };
  return (
    <button type="button" onClick={toggle} aria-label="Ganti tema" title="Ganti tema terang/gelap"
      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-card text-base ${className}`}>
      {gelap ? '🌙' : '☀️'}
    </button>
  );
}
