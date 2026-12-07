'use client';
// Floating toolbar seleksi teks di Studio — muncul saat pengguna menyorot teks
// pada kanvas naskah (rekaman live). Tidak merender apa pun selama tidak ada
// seleksi, jadi SSR/DOM statis tetap identik dengan live (uji cek-halaman aman).
//
// Aksi:
//  - Tanya AI   : membuka panel asisten melayang dengan teks terpilih terisi
//                 (kontrak window event 'mr-tanya' yang didengar AsistenPanel).
//  - Sorot      : menandai teks terpilih (klik lagi pada teks yang sama = lepas).
//  - Salin      : menyalin teks terpilih ke papan klip.
import { useEffect, useState } from 'react';
import { toast } from '@/components/Toaster';
import Ikon from './Ikon';

const AKSI = [
  { kunci: 'tanya', label: 'Tanya AI', ikon: 'sparkles', judul: 'Tanya AI tentang teks ini' },
  { kunci: 'sorot', label: 'Sorot', ikon: 'pen-line', judul: 'Sorot teks terpilih' },
  { kunci: 'salin', label: 'Salin', ikon: 'copy', judul: 'Salin teks terpilih' },
];

const LEBAR = 3 * 84; // perkiraan lebar toolbar (3 tombol)
const BATAS = 420; // batas karakter yang dikirim ke panel asisten (input panel max 600)

export default function StudioPilihTeks() {
  const [pos, setPos] = useState(null); // {x, y, teks}

  useEffect(() => {
    const wadah = document.querySelector('[data-studio-naskah]');
    if (!wadah) return;

    function pilih() {
      const sel = window.getSelection();
      if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return setPos(null);
      const teks = sel.toString().trim();
      if (teks.length < 2) return setPos(null);
      const rng = sel.getRangeAt(0);
      if (!wadah.contains(rng.commonAncestorContainer)) return setPos(null);
      const r = rng.getBoundingClientRect();
      if (!r.width && !r.height) return setPos(null);
      const x = Math.min(Math.max(8, r.left + r.width / 2 - LEBAR / 2), window.innerWidth - LEBAR - 8);
      const y = r.top > 64 ? r.top - 46 : r.bottom + 12;
      setPos({ x, y, teks });
    }

    const sembunyi = () => setPos(null);
    const onTombol = (e) => {
      if (e.key !== 'Escape') return;
      // Buang seleksi juga: kalau tidak, event 'keyup' tepat setelahnya akan
      // memanggil pilih() lagi (seleksi masih aktif) dan toolbar muncul kembali.
      setPos(null);
      window.getSelection()?.removeAllRanges();
    };

    document.addEventListener('selectionchange', pilih);
    document.addEventListener('mouseup', pilih);
    document.addEventListener('touchend', pilih);
    document.addEventListener('keyup', pilih);
    document.addEventListener('keydown', onTombol);
    window.addEventListener('scroll', sembunyi, true);
    return () => {
      document.removeEventListener('selectionchange', pilih);
      document.removeEventListener('mouseup', pilih);
      document.removeEventListener('touchend', pilih);
      document.removeEventListener('keyup', pilih);
      document.removeEventListener('keydown', onTombol);
      window.removeEventListener('scroll', sembunyi, true);
    };
  }, []);

  function tanya(teks) {
    const isi = teks.length > BATAS ? teks.slice(0, BATAS) + '…' : teks;
    const pesan = `Tolong jelaskan bagian berikut dari naskah saya dan beri saran perbaikannya:\n\n"${isi}"`;
    let sudah = false;
    try {
      sudah = window.dispatchEvent(new CustomEvent('mr-tanya', { detail: { teks: pesan } }));
    } catch {}
    setPos(null);
    if (!sudah) return;
    window.getSelection()?.removeAllRanges();
    toast('Pertanyaan dikirim ke panel AI.', 'ok');
  }

  function sorot() {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const rng = sel.getRangeAt(0);
    const induk = rng.commonAncestorContainer.nodeType === 1 ? rng.commonAncestorContainer : rng.commonAncestorContainer.parentElement;
    const sudah = induk?.closest?.('mark[data-sorot]');
    if (sudah) {
      const el = sudah;
      el.replaceWith(...el.childNodes);
      toast('Sorotan dilepas.', 'ok');
    } else {
      try {
        const mark = document.createElement('mark');
        mark.setAttribute('data-sorot', '1');
        mark.className = 'rounded bg-amber-200/70 px-0.5 text-inherit dark:bg-amber-300/25';
        rng.surroundContents(mark);
        toast('Teks disorot.', 'ok');
      } catch {
        toast('Pilih teks dalam satu paragraf untuk menyorot.', 'error');
      }
    }
    setPos(null);
    window.getSelection()?.removeAllRanges();
  }

  async function salin(teks) {
    try {
      await navigator.clipboard.writeText(teks);
      toast('Teks disalin.', 'ok');
    } catch {
      toast('Gagal menyalin — browser memblokir papan klip.', 'error');
    }
    setPos(null);
    window.getSelection()?.removeAllRanges();
  }

  function jalankan(kunci) {
    if (!pos) return;
    if (kunci === 'tanya') tanya(pos.teks);
    else if (kunci === 'sorot') sorot();
    else salin(pos.teks);
  }

  if (!pos) return null;

  return (
    <div
      role="toolbar"
      aria-label="Alat teks terpilih"
      style={{ left: pos.x, top: pos.y }}
      className="fixed z-50 flex items-center gap-0.5 rounded-full border border-line bg-card px-1 py-1 shadow-soft"
      onMouseDown={(e) => e.preventDefault()}
    >
      {AKSI.map((a) => (
        <button
          key={a.kunci}
          type="button"
          title={a.judul}
          aria-label={a.judul}
          onClick={() => jalankan(a.kunci)}
          className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold text-muted-fg transition-colors hover:bg-secondary hover:text-brand-dark"
        >
          <Ikon nama={a.ikon} className="size-4 shrink-0" />
          <span className="hidden sm:inline">{a.label}</span>
        </button>
      ))}
    </div>
  );
}