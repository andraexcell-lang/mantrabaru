'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function WordAddinPage() {
  const [teks, setTeks] = useState('Judul Skripsi Anda\n\nBAB I PENDAHULUAN\n1.1 Latar Belakang\n\n');
  const [muat, setMuat] = useState(false);
  const [hasil, setHasil] = useState('');

  async function tulisSubbab() {
    setMuat(true);
    try {
      const r = await fetch('/api/alat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'penulisan', data: { judul: '1.1 Latar Belakang', brief: teks.slice(0, 300), gaya: 'APA 7' } }),
      });
      const j = await r.json();
      setHasil(j.html || j.teks || '');
    } catch { setHasil('<p>Gagal. Coba lagi.</p>'); } finally { setMuat(false); }
  }

  return (
    <div className="container-x grid gap-6 py-10 lg:grid-cols-[1.6fr_1fr]">
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-2 text-sm">
          <span className="font-semibold">Dokumen1.docx — Microsoft Word</span>
          <span className="badge-blue">Mantra Add-in</span>
        </div>
        <textarea className="h-[520px] w-full resize-none bg-card p-6 font-serif text-[15px] leading-8 outline-none" value={teks} onChange={(e) => setTeks(e.target.value)} />
      </div>
      <div className="card-pad">
        <h1 className="h-title text-lg">Panel Mantra</h1>
        <p className="muted mt-2 text-sm">Add-in membaca struktur dokumen dan menulis sub-bab kosong pada posisi kursor.</p>
        <button onClick={tulisSubbab} className="btn-primary mt-4 w-full" disabled={muat}>{muat ? 'Menulis…' : 'Tulis sub-bab kosong'}</button>
        <Link href="/hubungkan" className="btn-ghost mt-2 w-full">Hubungkan dengan kode pairing</Link>
        <a href="/word-addin/manifest.xml" download className="btn-ghost mt-2 w-full">Unduh manifest.xml</a>
        {hasil && (
          <div className="mt-4 max-h-72 overflow-auto rounded-xl border border-line bg-surface p-3 text-sm prose-naskah" dangerouslySetInnerHTML={{ __html: hasil }} />
        )}
      </div>
    </div>
  );
}
