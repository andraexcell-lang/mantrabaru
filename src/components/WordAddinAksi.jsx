'use client';

import { useEffect } from 'react';

/**
 * WordAddinAksi — panel "Mantra Riset untuk Word" (task pane).
 * Markup direkam dari live; tombol "Hubungkan akun" diarahkan ke /hubungkan.
 */
export default function WordAddinAksi() {
  useEffect(() => {
    const tombol = [...document.querySelectorAll('button')].find((b) => /hubungkan akun/i.test(b.textContent || ''));
    if (!tombol) return;
    const klik = () => {
      window.location.href = '/hubungkan';
    };
    tombol.addEventListener('click', klik);
    return () => tombol.removeEventListener('click', klik);
  }, []);
  return null;
}