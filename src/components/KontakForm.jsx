'use client';
import { useState } from 'react';
import { toast } from '@/components/Toaster';

export default function KontakForm() {
  const [kirim, setKirim] = useState(false);
  const [data, setData] = useState({ nama: '', email: '', topik: 'Umum', pesan: '' });

  async function submit(e) {
    e.preventDefault();
    setKirim(true);
    try {
      await fetch('/api/log-klien', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jenis: 'kontak', data }),
      });
      toast('Pesan terkirim. Tim kami akan membalas dalam 1×24 jam kerja.', 'ok');
      setData({ nama: '', email: '', topik: 'Umum', pesan: '' });
    } catch {
      toast('Gagal mengirim. Coba lagi atau email kami langsung.', 'error');
    } finally { setKirim(false); }
  }

  return (
    <form onSubmit={submit} className="card-pad space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label">Nama</label><input required className="field" value={data.nama} onChange={(e) => setData({ ...data, nama: e.target.value })} /></div>
        <div><label className="label">Email</label><input required type="email" className="field" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} /></div>
      </div>
      <div><label className="label">Topik</label>
        <select className="field" value={data.topik} onChange={(e) => setData({ ...data, topik: e.target.value })}>
          {['Umum', 'Billing & pembayaran', 'Teknis', 'Kemitraan institusi', 'Refund'].map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div><label className="label">Pesan</label><textarea required rows={5} className="field" value={data.pesan} onChange={(e) => setData({ ...data, pesan: e.target.value })} /></div>
      <button className="btn-primary" disabled={kirim}>{kirim ? 'Mengirim…' : 'Kirim pesan'}</button>
    </form>
  );
}
