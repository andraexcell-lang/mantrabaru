'use client';
import { useEffect } from 'react';

/* Penyempurna interaksi halaman publik (beranda, harga, paket).
   Komponen ini TIDAK merender markup apa pun (SSR = null) sehingga subtree <main>
   tetap identik dengan capture. Setelah hidrasi ia menghidupkan:
   - kartu pilih paket (role="button" + aria-pressed) -> pindah sorotan ring
   - korsel testimoni (tombol sebelumnya/berikutnya + titik navigasi) */

const RING_AKTIF = ['ring-2', 'ring-brand-blue'];
const RING_NONAKTIF = ['ring-1', 'ring-line', 'hover:ring-brand-blue/40'];
const JARAK = 20; // gap-5 = 1.25rem = 20px

function pilihKartu(daftar, target) {
  for (const kartu of daftar) {
    const aktif = kartu === target;
    kartu.setAttribute('aria-pressed', aktif ? 'true' : 'false');
    kartu.classList.remove(...RING_AKTIF, ...RING_NONAKTIF);
    kartu.classList.add(...(aktif ? RING_AKTIF : RING_NONAKTIF));
  }
}

function hidupkanKartu(main) {
  const semua = [...main.querySelectorAll('[role="button"][aria-pressed]')];
  const grup = new Map();
  for (const kartu of semua) {
    const induk = kartu.parentElement;
    if (!induk) continue;
    if (!grup.has(induk)) grup.set(induk, []);
    grup.get(induk).push(kartu);
  }
  const bersih = [];
  for (const [induk, daftar] of grup) {
    if (daftar.length < 2) continue;
    const ambil = (ev) => {
      const kartu = ev.target instanceof Element ? ev.target.closest('[role="button"][aria-pressed]') : null;
      if (!kartu || kartu.parentElement !== induk) return null;
      if (ev.target.closest('button, a')) return null; // biarkan tombol di dalam kartu
      return kartu;
    };
    const klik = (ev) => {
      const kartu = ambil(ev);
      if (kartu) pilihKartu(daftar, kartu);
    };
    const tombol = (ev) => {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      const kartu = ambil(ev);
      if (!kartu) return;
      ev.preventDefault();
      pilihKartu(daftar, kartu);
    };
    induk.addEventListener('click', klik);
    induk.addEventListener('keydown', tombol);
    bersih.push(() => {
      induk.removeEventListener('click', klik);
      induk.removeEventListener('keydown', tombol);
    });
  }
  return bersih;
}

function hidupkanKorsel(korsel) {
  const track = korsel.querySelector('div[style*="--geser"]');
  if (!track) return null;
  const slide = [...track.children].filter((n) => n.getAttribute('aria-roledescription') === 'slide');
  if (slide.length < 2) return null;
  // tanda bahwa korsel ini sudah hidup, agar komponen *Aksi lain tidak dobel
  korsel.setAttribute('data-mr-korsel', 'interaksi');
  const titik = [...korsel.querySelectorAll('button[aria-label^="Ke posisi"]')];
  let indeks = 0;

  const posisiMaks = () => {
    const lebar = slide[0].getBoundingClientRect().width;
    if (!lebar) return slide.length - 1;
    const muat = Math.max(1, Math.round((track.clientWidth + JARAK) / (lebar + JARAK)));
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

  const aksi = titik.map((t, i) => {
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
    aksi.push(() => p.removeEventListener('click', fn));
  }

  const ubah = () => terapkan();
  window.addEventListener('resize', ubah);
  aksi.push(() => window.removeEventListener('resize', ubah));

  terapkan();
  return () => aksi.forEach((f) => f());
}

export default function InteraksiPublik() {
  useEffect(() => {
    const main = document.querySelector('main');
    if (!main) return;
    const bersih = [];
    bersih.push(...hidupkanKartu(main));
    for (const korsel of main.querySelectorAll('[aria-roledescription="carousel"]')) {
      const lepas = hidupkanKorsel(korsel);
      if (lepas) bersih.push(lepas);
    }
    return () => bersih.forEach((f) => f());
  }, []);

  return null;
}