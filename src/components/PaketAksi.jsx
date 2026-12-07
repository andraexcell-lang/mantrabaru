'use client';

import { useEffect } from 'react';
import { toast } from '@/components/Toaster';
import { gulirDanSorot, hitungMuat, pasangZoom } from '@/components/aksiDom';

/**
 * PaketAksi — interaktivitas untuk halaman paket:
 *   /paket, /paket/mahasiswa, /paket/profesor
 *
 * Komponen ini TIDAK merender markup apa pun (SSR = null) sehingga HTML tetap
 * identik dengan capture. Perilaku dipasang lewat event listener setelah halaman
 * hidup:
 *  - tombol "Perbesar tangkapan layar testimoni ..." -> pratinjau layar penuh
 *  - korsel testimoni (prev/next + titik) untuk halaman yang belum memakai
 *    InteraksiPublik (mis. /paket/mahasiswa). Bila InteraksiPublik sudah
 *    menangani (ditandai data-mr-korsel), korsel dilewati agar tidak dobel.
 *  - tombol "Pilih" pada daftar durasi -> tandai baris, perbarui harga di CTA
 *    sticky, dan beri toast
 *  - CTA "Beli Sekarang ..." -> /daftar membawa paket & durasi terpilih
 *  - CTA "Checkout ..." (template gratis) -> /register
 */

const JARAK = 20; // gap-5 = 1.25rem = 20px

function teksBersih(el) {
  return (el && el.textContent ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

function hidupkanKorsel(korsel) {
  const track = korsel.querySelector('div[style*="--geser"]');
  if (!track) return null;
  const slide = [...track.children].filter((n) => n.getAttribute('aria-roledescription') === 'slide');
  if (slide.length < 2) return null;

  const titik = [...korsel.querySelectorAll('button[aria-label^="Ke posisi"]')];
  let indeks = 0;

  const posisiMaks = () => {
    const lebar = slide[0].getBoundingClientRect().width;
    if (!lebar) return slide.length - 1;
    const muat = hitungMuat(track, slide[0]);
    return Math.max(0, Math.min(slide.length - muat, slide.length - 1));
  };

  const terapkan = () => {
    const maks = posisiMaks();
    if (indeks > maks) indeks = maks;
    if (indeks < 0) indeks = 0;
    const lebar = slide[0].getBoundingClientRect().width + JARAK;
    track.style.setProperty('--geser', `-${indeks * lebar}px`);
    if (track.scrollWidth > track.clientWidth + 1) {
      track.scrollTo({ left: indeks * lebar, behavior: 'smooth' });
    }
    titik.forEach((t, i) => {
      const aktif = i === Math.min(indeks, titik.length - 1);
      t.setAttribute('aria-current', aktif ? 'true' : 'false');
      t.classList.remove('w-6', 'w-1.5', 'bg-ai', 'bg-line-kuat', 'hover:bg-muted-fg');
      t.classList.add(...(aktif ? ['w-6', 'bg-ai'] : ['w-1.5', 'bg-line-kuat', 'hover:bg-muted-fg']));
    });
  };

  const ke = (i) => {
    indeks = i;
    terapkan();
  };

  const bersih = titik.map((t, i) => {
    const fn = () => ke(i);
    t.addEventListener('click', fn);
    return () => t.removeEventListener('click', fn);
  });

  const bagian = korsel.closest('section') || korsel.parentElement;
  const panah = bagian
    ? [...bagian.querySelectorAll('button[aria-label="Testimoni sebelumnya"], button[aria-label="Testimoni berikutnya"]')]
    : [];
  for (const p of panah) {
    const maju = p.getAttribute('aria-label') === 'Testimoni berikutnya';
    const fn = () => ke(indeks + (maju ? 1 : -1));
    p.addEventListener('click', fn);
    bersih.push(() => p.removeEventListener('click', fn));
  }

  const ubah = () => terapkan();
  window.addEventListener('resize', ubah);
  bersih.push(() => window.removeEventListener('resize', ubah));

  terapkan();
  return () => bersih.forEach((f) => f());
}

/** Perbarui harga pada tombol CTA sticky ("Beli Sekarang — Rp ..."). */
function perbaruiHargaCta(main, harga) {
  if (!harga) return null;
  const cta = [...main.querySelectorAll('button')].find((b) => /^(beli sekarang|checkout)/i.test(teksBersih(b)));
  if (!cta) return null;
  const simpul = [...cta.childNodes].find(
    (n) => n.nodeType === 3 && /Rp[\s\u00a0]/.test(n.nodeValue || ''),
  );
  if (simpul) {
    simpul.nodeValue = simpul.nodeValue.replace(/Rp[\s\u00a0][\d.]+/g, harga);
  }
  return cta;
}

export default function PaketAksi() {
  useEffect(() => {
    const main = document.querySelector('main');
    if (!main) return;

    const bersihZoom = pasangZoom(main);
    const bersihKorsel = [];

    for (const korsel of main.querySelectorAll('[aria-roledescription="carousel"]')) {
      if (korsel.hasAttribute('data-mr-korsel')) continue; // sudah ditangani InteraksiPublik
      const lepas = hidupkanKorsel(korsel);
      if (lepas) {
        korsel.setAttribute('data-mr-korsel', 'paket');
        bersihKorsel.push(lepas);
      }
    }

    // ---------- pilih durasi ----------
    const semuaTombol = [...main.querySelectorAll('button')];
    const tombolPilih = semuaTombol.filter(
      (b) => !b.getAttribute('aria-label') && /^pilih\b/i.test(teksBersih(b)),
    );

    let pilihan = null; // { judul, harga, baris, kelasAsli }
    const bersihPilih = [];

    for (const btn of tombolPilih) {
      const baris = btn.closest('div.rounded-card') || btn.parentElement;
      const klik = () => {
        const judulEl = baris ? baris.querySelector('p.text-sm.font-semibold') : null;
        const hargaEl = baris ? baris.querySelector('span.font-semibold') : null;
        const judul = teksBersih(judulEl) || 'paket ini';
        const harga = teksBersih(hargaEl);

        if (pilihan && pilihan.baris) {
          pilihan.baris.className = pilihan.kelasAsli;
        }
        if (baris) {
          pilihan = { judul, harga, baris, kelasAsli: baris.className };
          baris.className = baris.className + ' ring-2 ring-brand-blue border-brand-blue';
          gulirDanSorot(baris);
        } else {
          pilihan = { judul, harga };
        }

        const cta = perbaruiHargaCta(main, harga);
        if (cta) {
          cta.classList.add('outline', 'outline-2', 'outline-offset-2', 'outline-brand-blue');
          window.setTimeout(
            () => cta.classList.remove('outline', 'outline-2', 'outline-offset-2', 'outline-brand-blue'),
            1500,
          );
        }
        toast(`Paket ${judul} dipilih${harga ? ` — ${harga}` : ''}.`, 'ok');
      };
      btn.addEventListener('click', klik);
      bersihPilih.push(() => btn.removeEventListener('click', klik));
    }

    // ---------- CTA utama ----------
    const onClick = (ev) => {
      const target = ev.target;
      if (!(target instanceof Element)) return;
      const btn = target.closest('button');
      if (!btn || !main.contains(btn)) return;
      if (btn.getAttribute('aria-label')) return;
      const teks = teksBersih(btn);

      if (/^beli sekarang/i.test(teks)) {
        ev.preventDefault();
        const params = new URLSearchParams();
        const slug = window.location.pathname.includes('profesor') ? 'profesor'
          : window.location.pathname.includes('mahasiswa') ? 'mahasiswa' : '';
        if (slug) params.set('paket', slug);
        if (pilihan) {
          if (pilihan.judul) params.set('durasi', pilihan.judul);
          if (pilihan.harga) params.set('harga', pilihan.harga);
        }
        const q = params.toString();
        window.location.href = '/daftar' + (q ? `?${q}` : '') + '#paket';
        return;
      }

      if (/^checkout/i.test(teks)) {
        ev.preventDefault();
        toast('Template Skripsi gratis — buat akun dulu untuk mengunduh filenya.', 'info');
        window.setTimeout(() => {
          window.location.href = '/register';
        }, 700);
      }
    };

    main.addEventListener('click', onClick);
    // penanda runtime (tidak ikut SSR) bahwa interaksi halaman paket sudah terpasang
    main.setAttribute('data-mr-aksi', 'paket');

    return () => {
      main.removeAttribute('data-mr-aksi');
      main.removeEventListener('click', onClick);
      bersihPilih.forEach((f) => f());
      bersihKorsel.forEach((f) => f());
      bersihZoom();
    };
  }, []);

  return null;
}