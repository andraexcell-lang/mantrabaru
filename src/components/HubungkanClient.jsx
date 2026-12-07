'use client';
import { useState } from 'react';
import Link from 'next/link';
import { toast } from '@/components/Toaster';

export default function HubungkanClient() {
  const [kode, setKode] = useState('');
  const [status, setStatus] = useState(null);
  const [muat, setMuat] = useState(false);

  async function cek(e) {
    e.preventDefault();
    setMuat(true);
    try {
      const r = await fetch(`/api/v1/pair?kode=${encodeURIComponent(kode)}`);
      const j = await r.json();
      setStatus(j);
      if (j.status === 'disetujui') toast('Perangkat berhasil dihubungkan.', 'ok');
      else toast(j.pesan || 'Kode diterima, menunggu persetujuan.', 'info');
    } catch { toast('Gagal memeriksa kode.', 'error'); } finally { setMuat(false); }
  }

  return (
    <div className="container-x grid gap-8 py-14 lg:grid-cols-2">
      <div>
        <h1 className="h-title text-3xl">Hubungkan perangkat</h1>
        <p className="muted mt-3">Masukkan kode pairing 8 karakter (format XXXX-XXXX) yang tampil pada plugin Word Anda.</p>
        <form onSubmit={cek} className="card-pad mt-6 space-y-4">
          <div>
            <label className="label">Kode pairing</label>
            <input className="field font-mono text-lg tracking-widest" placeholder="ABCD-1234" value={kode}
              onChange={(e) => setKode(e.target.value.toUpperCase())} maxLength={9} />
          </div>
          <button className="btn-primary w-full" disabled={muat || kode.length < 8}>{muat ? 'Memeriksa…' : 'Hubungkan'}</button>
        </form>
        {status && (
          <div className="card-pad mt-4 text-sm">
            <p>Status: <strong>{status.status || 'tidak diketahui'}</strong></p>
            {status.pesan && <p className="muted mt-1">{status.pesan}</p>}
          </div>
        )}
      </div>
      <div className="card-pad">
        <h2 className="h-title text-lg">Belum punya kode?</h2>
        <p className="muted mt-2 text-sm">Buka plugin Mantra di Microsoft Word; kode akan dibuat otomatis dan kedaluwarsa dalam 10 menit.</p>
        <Link href="/plugin-word" className="btn-ghost mt-4">Cara memasang plugin Word</Link>
      </div>
    </div>
  );
}
