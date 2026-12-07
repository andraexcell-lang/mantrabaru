'use client';
import { useEffect, useRef } from 'react';
import { toast } from '@/components/Toaster';

/* Interaktivitas halaman "Impor Skripsi".
 * Markup-nya direkam apa adanya dari live (public/rekaman/halaman/impor.html),
 * jadi komponen ini hanya memasang listener DOM (tanpa mengubah DOM saat render). */
const AKTIF = 'border-brand-blue bg-brand-blue/10 text-brand-blue';
const NONAKTIF = 'border-line text-muted-fg hover:border-brand-blue/50';
const JENIS = ['Skripsi', 'Tesis', 'Disertasi'];

export default function ImporAksi() {
  const refJenis = useRef('Skripsi');
  const refMetode = useRef('Kuantitatif');
  const refBerkas = useRef(null);
  const refMuat = useRef(false);

  useEffect(() => {
    const akar = document.querySelector('main') || document;
    const tombol = [...akar.querySelectorAll('button[type="button"]')];
    const input = akar.querySelector('input[type="file"]');
    const kirim = akar.querySelector('button:not([type="button"])');

    const aturAktif = (grup, dipilih) => {
      tombol.filter((b) => JENIS.includes(b.textContent.trim().split(' ')[0]) === grup).forEach((b) => {
        const aktif = grup ? b.textContent.trim().startsWith(dipilih) : b.textContent.trim().startsWith(dipilih);
        b.classList.remove(...AKTIF.split(' '), ...NONAKTIF.split(' '));
        b.classList.add(...(aktif ? AKTIF : NONAKTIF).split(' '));
      });
    };

    const klikChip = (e) => {
      const b = e.currentTarget;
      const teks = b.textContent.trim();
      const grup = JENIS.includes(teks.split(' ')[0]);
      const nilai = grup ? JENIS.find((x) => teks.startsWith(x)) : ['Kuantitatif', 'Kualitatif', 'R&D', 'Mixed Method', 'Eksperimen/Rekayasa'].find((x) => teks.startsWith(x));
      if (!nilai) return;
      if (grup) refJenis.current = nilai; else refMetode.current = nilai;
      aturAktif(grup, nilai);
    };
    tombol.forEach((b) => b.addEventListener('click', klikChip));

    const pilihBerkas = (e) => {
      const f = e.target.files?.[0] || null;
      refBerkas.current = f;
      const label = e.target.closest('label');
      const judul = label?.querySelector('span.font-semibold') || label?.querySelector('span');
      if (judul && f) judul.textContent = f.name;
      if (kirim) kirim.toggleAttribute('disabled', !f);
    };
    input?.addEventListener('change', pilihBerkas);

    const onKirim = async (e) => {
      e.preventDefault();
      if (refMuat.current || !refBerkas.current) return;
      refMuat.current = true;
      if (kirim) kirim.setAttribute('disabled', '');
      toast('Menganalisis berkas…', 'info');
      try {
        const fd = new FormData();
        fd.append('berkas', refBerkas.current);
        fd.append('jenis', refJenis.current);
        fd.append('metode', refMetode.current);
        const r = await fetch('/api/impor', { method: 'POST', body: fd });
        const j = await r.json();
        if (!j.ok) { toast(j.error || 'Gagal menganalisis berkas.', 'error'); if (kirim) kirim.removeAttribute('disabled'); refMuat.current = false; return; }
        toast(`Proyek dibuat: ${j.jumlahBab} bab, ${j.jumlahSub} sub-bab.`, 'ok');
        window.location.href = '/dashboard/member/studio/' + j.proyekId;
      } catch {
        toast('Terjadi kesalahan jaringan.', 'error');
        if (kirim) kirim.removeAttribute('disabled');
        refMuat.current = false;
      }
    };
    kirim?.addEventListener('click', onKirim);

    return () => {
      tombol.forEach((b) => b.removeEventListener('click', klikChip));
      input?.removeEventListener('change', pilihBerkas);
      kirim?.removeEventListener('click', onKirim);
    };
  }, []);

  return null;
}
