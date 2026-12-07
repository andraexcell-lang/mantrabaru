'use client';

import { useEffect } from 'react';
import { toast } from '@/components/Toaster';

/**
 * CobaAksi — interaktivitas form "coba gratis" (/coba/skripsi).
 *
 * Markup form direkam apa adanya dari live (tidak diubah saat SSR). Komponen ini
 * hanya memasang event listener di DOM setelah halaman hidup: memilih chip
 * (jenis penelitian, metode, sumber referensi), mengaktifkan tombol unggah logo,
 * lalu mengirim data ke API replika /api/coba/skripsi/create dan mengalihkan ke
 * halaman proyek hasilnya.
 */

const AKTIF = ['border-brand-blue', 'bg-brand-blue/10', 'text-brand-blue'];
const MATI = ['border-line', 'text-muted-fg', 'hover:border-brand-blue/50'];
const SEMUA = [...AKTIF, ...MATI];

const JENIS = { skripsi: 'Skripsi (S1)', tesis: 'Tesis (S2)', disertasi: 'Disertasi (S3)' };
const JENJANG = { Skripsi: 'S1', Tesis: 'S2', Disertasi: 'S3' };

function pasangChip(btn, aktif) {
  SEMUA.forEach((k) => btn.classList.remove(k));
  (aktif ? AKTIF : MATI).forEach((k) => btn.classList.add(k));
}

function keDataUrl(berkas) {
  return new Promise((selesai) => {
    const baca = new FileReader();
    baca.onload = () => selesai(String(baca.result || ''));
    baca.onerror = () => selesai('');
    baca.readAsDataURL(berkas);
  });
}

export default function CobaAksi() {
  useEffect(() => {
    const form = document.querySelector('main form');
    if (!form) return;

    let jenis = 'Skripsi (S1)';
    let metode = 'Kuantitatif';
    const sumber = new Set(['Umum']);

    const tombol = [...form.querySelectorAll('button[type="button"]')];
    const chipSumber = /^(Umum|Terindeks Sinta|Terindeks Scopus)$/;
    const chipJenis = /^(Skripsi \(S1\)|Tesis \(S2\)|Disertasi \(S3\))$/;

    const klik = (e) => {
      const btn = e.target.closest('button[type="button"]');
      if (!btn || !form.contains(btn)) return;
      const teks = (btn.textContent || '').replace(/\s+/g, ' ').trim();
      if (chipJenis.test(teks)) {
        jenis = teks;
        tombol.filter((b) => chipJenis.test((b.textContent || '').trim())).forEach((b) => pasangChip(b, b === btn));
      } else if (chipSumber.test(teks)) {
        const hidup = !sumber.has(teks);
        if (hidup) sumber.add(teks);
        else sumber.delete(teks);
        pasangChip(btn, hidup);
        if (!sumber.size) {
          sumber.add('Umum');
          const umum = tombol.find((b) => (b.textContent || '').trim() === 'Umum');
          if (umum) pasangChip(umum, true);
        }
      } else {
        metode = teks;
        tombol
          .filter((b) => !chipJenis.test((b.textContent || '').trim()) && !chipSumber.test((b.textContent || '').trim()))
          .forEach((b) => pasangChip(b, b === btn));
      }
    };
    form.addEventListener('click', klik);

    // logo kampus: label pembungkus input file
    const berkas = form.querySelector('input[type="file"]');
    const pratinjau = (e) => {
      const f = e.target.files && e.target.files[0];
      const teks = form.querySelector('label span.text-xs.font-semibold');
      if (f && teks) teks.textContent = f.name;
    };
    if (berkas) berkas.addEventListener('change', pratinjau);

    // ?jenis=tesis / disertasi -> pilih chip yang sesuai (tanpa mengubah SSR)
    const pilih = (JENIS[new URLSearchParams(window.location.search).get('jenis')] || '').trim();
    if (pilih && pilih !== jenis) {
      const btn = tombol.find((b) => (b.textContent || '').trim() === pilih);
      if (btn) {
        jenis = pilih;
        tombol.filter((b) => chipJenis.test((b.textContent || '').trim())).forEach((b) => pasangChip(b, b === btn));
      }
    }

    const kirim = async (e) => {
      e.preventDefault();
      const nilai = (id) => (form.querySelector('#' + id)?.value || '').trim();
      const judul = nilai('judul');
      const nama = nilai('nama');
      const nim = nilai('nim');
      const kampus = nilai('kampus');
      if (!judul) return toast('Isi judul penelitian terlebih dahulu.', 'error');
      if (!nama || !nim) return toast('Isi Nama dan NIM untuk halaman depan skripsi.', 'error');
      if (!kampus) return toast('Isi nama kampus dulu.', 'error');

      const pilihan = form.querySelectorAll('select');
      const f = berkas?.files?.[0];
      const logo = f ? await keDataUrl(f) : '';
      const jenisPenelitian = jenis.split(' ')[0];
      const tombolKirim = form.querySelector('button[type="submit"]');
      if (tombolKirim) tombolKirim.disabled = true;

      try {
        const r = await fetch('/api/coba/skripsi/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            judul,
            jenisPenelitian,
            jenjang: JENJANG[jenisPenelitian] || 'S1',
            metode,
            nama,
            nim,
            kampus,
            jur: nilai('jur'),
            fak: nilai('fak'),
            logo,
            tahun: pilihan[0]?.value || '',
            referensiDari: pilihan[1]?.value || 'all',
            gayaSitasi: pilihan[2]?.value || 'APA 7th',
            sumberReferensi: [...sumber],
            cfTurnstileResponse: 'simulasi-token',
          }),
        });
        const j = await r.json().catch(() => ({}));
        if (!j.ok) throw new Error(j.error || 'Gagal membuat proyek demo.');
        window.location.href = j.redirect || '/coba';
      } catch (err) {
        if (tombolKirim) tombolKirim.disabled = false;
        toast(err?.message || 'Gagal membuat proyek demo.', 'error');
      }
    };
    form.addEventListener('submit', kirim);

    return () => {
      form.removeEventListener('click', klik);
      form.removeEventListener('submit', kirim);
      if (berkas) berkas.removeEventListener('change', pratinjau);
    };
  }, []);

  return null;
}