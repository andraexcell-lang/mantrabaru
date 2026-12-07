'use client';
import { useEffect, useState } from 'react';
import Ikon from './Ikon';

const KUNCI = 'mantra_info_update_seen';

function ambilIdYoutube(url = '') {
  const m = String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/i);
  return m ? m[1] : '';
}

export default function InfoUpdateModal({ info }) {
  // PERSIS LIVE: modal ikut ter-render TERBUKA saat SSR (semua capture dashboard
  // memuatnya terbuka), lalu ditutup di klien bila pengguna sudah pernah menutup
  // versi ini (localStorage).
  const [buka, setBuka] = useState(true);

  useEffect(() => {
    try {
      if (!info?.aktif || localStorage.getItem(KUNCI) === String(info?.versi)) setBuka(false);
    } catch {
      if (!info?.aktif) setBuka(false);
    }
  }, [info?.aktif, info?.versi]);

  if (!info?.aktif || !buka) return null;

  function tutup() {
    try { localStorage.setItem(KUNCI, String(info?.versi)); } catch {}
    setBuka(false);
  }

  const videoId = ambilIdYoutube(info?.videoUrl || '');

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4" onClick={tutup}>
      <div className="w-full max-w-lg overflow-hidden rounded-xl bg-card shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-2 border-b border-line p-5">
          <h2 className="flex items-center gap-2 font-heading text-lg text-brand-dark">
            <Ikon nama="megaphone" className="size-5 text-brand-blue" />
            {' '}
            {info.judul || 'Info Update'}
          </h2>
          <button type="button" onClick={tutup} aria-label="Tutup" className="shrink-0 rounded p-1 text-muted hover:bg-secondary hover:text-brand-dark">
            <Ikon nama="x" className="size-5" />
          </button>
        </div>
        <div className="max-h-[70vh] space-y-4 overflow-y-auto p-5">
          {videoId ? (
            <iframe
              src={`https://www.youtube.com/embed/${videoId}`}
              title="Video update"
              allowFullScreen
              className="aspect-video w-full rounded-lg border border-line"
            />
          ) : info.videoUrl ? (
            <a href={info.videoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-md bg-brand-blue/10 px-3 py-2 text-sm font-semibold text-brand-blue hover:bg-brand-blue/20">
              <Ikon nama="circle-play" className="size-4" />
              Tonton video update
            </a>
          ) : null}
          {info.pesan && <p className="whitespace-pre-wrap text-sm leading-relaxed text-brand-dark">{info.pesan}</p>}
        </div>
        <div className="flex justify-end border-t border-line p-4">
          <button type="button" onClick={tutup} className="rounded-md bg-brand-blue px-4 py-2 text-sm font-semibold text-white hover:bg-brand-blue/90">Mengerti</button>
        </div>
      </div>
    </div>
  );
}
