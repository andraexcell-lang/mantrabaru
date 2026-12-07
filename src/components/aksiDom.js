/**
 * Helper DOM kecil untuk komponen *Aksi (client, return null).
 *
 * Semua fungsi di sini hanya menyentuh DOM setelah halaman hidup (useEffect),
 * jadi tidak memengaruhi HTML hasil SSR / capture.
 */

const KELAS_SOROT = ['outline', 'outline-2', 'outline-offset-4', 'outline-brand-blue'];

/** Gulir elemen ke tengah layar lalu beri sorotan singkat. */
export function gulirDanSorot(el, ms = 1800) {
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.add(...KELAS_SOROT);
  window.setTimeout(() => el.classList.remove(...KELAS_SOROT), ms);
}

let overlayAktif = null;
let bersihOverlay = null;

/** Tutup pratinjau gambar (bila ada). */
export function tutupGambar() {
  if (bersihOverlay) bersihOverlay();
  bersihOverlay = null;
  if (overlayAktif) overlayAktif.remove();
  overlayAktif = null;
  document.documentElement.style.removeProperty('overflow');
}

/** Buka pratinjau gambar layar penuh. */
export function bukaGambar(src, alt, caption) {
  tutupGambar();
  if (!src) return;

  const el = document.createElement('div');
  el.setAttribute('data-mr-zoom', '1');
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', 'Pratinjau gambar testimoni');
  el.className =
    'fixed inset-0 z-[200] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm';

  const tombol = document.createElement('button');
  tombol.type = 'button';
  tombol.setAttribute('aria-label', 'Tutup pratinjau');
  tombol.className =
    'absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-white/10 text-2xl leading-none text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';
  tombol.textContent = '\u00d7';

  const figure = document.createElement('figure');
  figure.className = 'flex max-h-full max-w-5xl flex-col items-center overflow-auto';

  const img = document.createElement('img');
  img.src = src;
  img.alt = alt || 'Tangkapan layar testimoni';
  img.decoding = 'async';
  img.className = 'max-h-[86vh] w-auto max-w-full rounded-xl bg-white object-contain shadow-2xl';

  const cap = document.createElement('figcaption');
  cap.className = 'mt-3 max-w-3xl text-center text-xs leading-relaxed text-white/70';
  cap.textContent = caption || 'Klik di luar gambar atau tekan Esc untuk menutup.';

  figure.appendChild(img);
  figure.appendChild(cap);
  el.appendChild(tombol);
  el.appendChild(figure);
  document.body.appendChild(el);
  document.documentElement.style.overflow = 'hidden';

  const onKey = (ev) => {
    if (ev.key === 'Escape') {
      ev.preventDefault();
      tutupGambar();
    }
  };
  const onKlik = (ev) => {
    if (ev.target === el || tombol.contains(ev.target)) {
      ev.preventDefault();
      tutupGambar();
    }
  };

  document.addEventListener('keydown', onKey);
  el.addEventListener('click', onKlik);
  bersihOverlay = () => {
    document.removeEventListener('keydown', onKey);
    el.removeEventListener('click', onKlik);
  };
  overlayAktif = el;
  if (tombol.focus) tombol.focus({ preventScroll: true });
}

/**
 * Pasang perilaku "perbesar gambar" untuk tombol
 * aria-label="Perbesar tangkapan layar testimoni ..." di dalam akar.
 * Mengembalikan fungsi pembersih.
 */
export function pasangZoom(akar) {
  const cari = (target) => {
    if (!(target instanceof Element)) return null;
    const btn = target.closest('button[aria-label^="Perbesar tangkapan layar"]');
    if (!btn || (akar && !akar.contains(btn))) return null;
    return btn;
  };

  const klik = (ev) => {
    const btn = cari(ev.target);
    if (!btn) return;
    ev.preventDefault();
    const img = btn.querySelector('img');
    if (!img) return;
    bukaGambar(img.currentSrc || img.src, img.alt, 'Tekan Esc atau klik di luar gambar untuk menutup.');
  };

  const tekan = (ev) => {
    if (ev.key !== 'Enter' && ev.key !== ' ') return;
    const btn = cari(ev.target);
    if (!btn) return;
    ev.preventDefault();
    btn.click();
  };

  document.addEventListener('click', klik);
  document.addEventListener('keydown', tekan);
  return () => {
    document.removeEventListener('click', klik);
    document.removeEventListener('keydown', tekan);
    tutupGambar();
  };
}

/**
 * Ukuran korsel: berapa slide terlihat sekaligus.
 */
export function hitungMuat(track, slide) {
  const lebar = slide.getBoundingClientRect().width;
  if (!lebar) return 1;
  return Math.max(1, Math.round((track.clientWidth + 20) / (lebar + 20)));
}