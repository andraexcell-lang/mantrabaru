'use client';

import { useEffect } from 'react';
import { toast } from '@/components/Toaster';
import { gulirDanSorot, pasangZoom } from '@/components/aksiDom';

/**
 * PublikAksi — interaktivitas tambahan untuk beranda publik (/).
 *
 * Komponen ini TIDAK merender markup apa pun (SSR = null) sehingga HTML tetap
 * identik dengan capture. Yang dihidupkan setelah hidrasi:
 *  - tombol "Perbesar tangkapan layar testimoni ..." -> pratinjau layar penuh
 *  - tombol "Lihat cara kerja" -> gulir + sorot demo produk di bawah hero
 *  - tombol "Bayar Sekarang" di kartu harga -> buka /daftar membawa pilihan paket
 *
 * Korsel testimoni + pemilihan kartu paket sudah ditangani InteraksiPublik,
 * tombol Install/Download/Notifikasi/Menu akun ditangani AksiGlobal — di sini
 * sengaja tidak disentuh supaya tidak dobel.
 */

function namaPaket(btn) {
  const kartu = btn.closest('[role="button"]');
  if (!kartu) return { paket: '', harga: '' };
  const durasi = kartu.querySelector('div.text-xs.font-semibold.uppercase');
  const harga = kartu.querySelector('span.font-heading.text-3xl');
  const seksi = kartu.closest('section');
  const jenjang = seksi ? seksi.querySelector('h3') : null;

  const bagian = [jenjang ? jenjang.textContent.trim() : '', durasi ? durasi.textContent.trim() : '']
    .filter(Boolean)
    .join(' ');
  return {
    paket: bagian.replace(/\s+/g, ' ').trim(),
    harga: harga ? harga.textContent.replace(/\s+/g, ' ').trim() : '',
  };
}

export default function PublikAksi() {
  useEffect(() => {
    const main = document.querySelector('main');
    if (!main) return;

    const bersihZoom = pasangZoom(main);

    const onClick = (ev) => {
      const target = ev.target;
      if (!(target instanceof Element)) return;
      const btn = target.closest('button');
      if (!btn || !main.contains(btn)) return;
      // tombol dengan aria-label (zoom, korsel, unduh) bukan urusan kita
      if (btn.getAttribute('aria-label')) return;

      const teks = (btn.textContent || '').replace(/\s+/g, ' ').trim();

      // "Lihat cara kerja" -> sorot demo produk
      if (/^lihat cara kerja$/i.test(teks)) {
        ev.preventDefault();
        const demo =
          main.querySelector('[class*="shadow-produk"]') ||
          main.querySelector('section:nth-of-type(2)');
        if (demo) gulirDanSorot(demo);
        return;
      }

      // "Bayar Sekarang" pada kartu harga -> halaman daftar/checkout
      if (/^bayar sekarang$/i.test(teks)) {
        ev.preventDefault();
        const { paket, harga } = namaPaket(btn);
        const params = new URLSearchParams();
        if (paket) params.set('paket', paket);
        if (harga) params.set('harga', harga);
        const q = params.toString();
        if (paket) toast(`Paket ${paket} dipilih. Lanjut isi data di halaman checkout.`, 'info');
        window.location.href = '/daftar' + (q ? `?${q}` : '') + '#paket';
      }
    };

    main.addEventListener('click', onClick);
    // penanda runtime (tidak ikut SSR) bahwa interaksi beranda sudah terpasang
    main.setAttribute('data-mr-aksi', 'publik');

    return () => {
      main.removeAttribute('data-mr-aksi');
      main.removeEventListener('click', onClick);
      bersihZoom();
    };
  }, []);

  return null;
}