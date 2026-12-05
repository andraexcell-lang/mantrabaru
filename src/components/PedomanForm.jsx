'use client';
import { useState } from 'react';
import { simpanPedomanAction } from '@/server/actions/extra';
import { toast } from '@/components/Toaster';
import { KAMPUS } from '@/lib/seed/akademik';

export default function PedomanForm() {
  const [kampus, setKampus] = useState('');
  const [nama, setNama] = useState('');
  const [muat, setMuat] = useState(false);

  async function kirim(e) {
    e.preventDefault();
    if (!kampus.trim()) { toast('Nama kampus wajib diisi.', 'error'); return; }
    setMuat(true);
    const r = await simpanPedomanAction({ kampus, nama, ukuran: '1,8 MB' });
    setMuat(false);
    if (!r.ok) { toast(r.error || 'Gagal menyimpan pedoman.', 'error'); return; }
    toast('Pedoman tersimpan. Format akan dipakai pada ekspor berikutnya.', 'ok');
    setKampus('');
    setNama('');
    window.location.reload();
  }

  return (
    <form onSubmit={kirim} className="card card-pad space-y-3">
      <div>
        <label className="label" htmlFor="pd-kampus">Nama kampus</label>
        <input id="pd-kampus" list="daftar-kampus" className="field" value={kampus} onChange={(e) => setKampus(e.target.value)} placeholder="Universitas Terbuka" required />
        <datalist id="daftar-kampus">
          {KAMPUS.map((k) => <option key={k} value={k} />)}
        </datalist>
      </div>
      <div>
        <label className="label" htmlFor="pd-berkas">Berkas pedoman (opsional)</label>
        <input id="pd-berkas" className="field" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Panduan Skripsi 2024.pdf" />
        <p className="muted mt-1 text-xs">Format diekstrak otomatis: font, spasi, margin, sitasi, penomoran.</p>
      </div>
      <button className="btn-primary" disabled={muat}>{muat ? 'Menyimpan…' : 'Simpan pedoman'}</button>
    </form>
  );
}