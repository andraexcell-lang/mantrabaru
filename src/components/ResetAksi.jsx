'use client';

import { useEffect } from 'react';
import { toast } from '@/components/Toaster';

/**
 * ResetAksi — interaktivitas halaman /reset-password?token=… (form kata sandi baru).
 * Markup direkam dari live; tombol mata & tombol simpan diaktifkan lewat DOM.
 */
export default function ResetAksi({ token }) {
  useEffect(() => {
    const form = document.querySelector('main form');
    if (!form) return;
    const sandi = form.querySelector('#password');
    const ulang = form.querySelector('#confirm');
    const simpan = form.querySelector('button[type="submit"]');
    if (!sandi || !ulang || !simpan) return;

    const segarkan = () => {
      simpan.disabled = !(sandi.value.length >= 8 && sandi.value === ulang.value);
    };
    segarkan();

    const mata = [...form.querySelectorAll('button[aria-label="Tampilkan password"]')];
    const toggle = (e) => {
      const btn = e.currentTarget;
      const input = btn.parentElement?.querySelector('input');
      if (!input) return;
      const tampil = input.type === 'password';
      input.type = tampil ? 'text' : 'password';
      btn.title = tampil ? 'Sembunyikan' : 'Tampilkan';
      btn.setAttribute('aria-label', tampil ? 'Sembunyikan password' : 'Tampilkan password');
    };
    mata.forEach((b) => b.addEventListener('click', toggle));

    const kirim = async (e) => {
      e.preventDefault();
      if (sandi.value.length < 8) return toast('Kata sandi minimal 8 karakter.', 'error');
      if (sandi.value !== ulang.value) return toast('Konfirmasi kata sandi tidak cocok.', 'error');
      simpan.disabled = true;
      try {
        const r = await fetch('/api/auth/reset-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token, password: sandi.value }),
        });
        const j = await r.json().catch(() => ({}));
        if (!j.ok) throw new Error(j.error || 'Reset gagal.');
        toast('Kata sandi diperbarui. Silakan masuk.', 'ok');
        window.location.href = j.redirect || '/login?reset=1';
      } catch (err) {
        simpan.disabled = false;
        toast(err?.message || 'Reset gagal.', 'error');
      }
    };
    form.addEventListener('submit', kirim);
    sandi.addEventListener('input', segarkan);
    ulang.addEventListener('input', segarkan);

    return () => {
      form.removeEventListener('submit', kirim);
      sandi.removeEventListener('input', segarkan);
      ulang.removeEventListener('input', segarkan);
      mata.forEach((b) => b.removeEventListener('click', toggle));
    };
  }, [token]);

  return null;
}