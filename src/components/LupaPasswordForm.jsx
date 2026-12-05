'use client';
import { useState } from 'react';
import Link from 'next/link';
import { toast } from '@/components/Toaster';

export default function LupaPasswordPage() {
  const [email, setEmail] = useState('');
  const [tautan, setTautan] = useState('');
  const [muat, setMuat] = useState(false);
  async function kirim(e) {
    e.preventDefault(); setMuat(true);
    try {
      const r = await fetch('/api/auth/lupa-password', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
      const j = await r.json();
      setTautan(j.tautan || '');
      toast(j.pesan || 'Permintaan diproses.', 'info');
    } catch { toast('Gagal memproses.', 'error'); } finally { setMuat(false); }
  }
  return (
    <form onSubmit={kirim} className="space-y-4">
      <div><label className="label">Email akun</label><input type="email" required className="field" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
      <button className="btn-primary w-full" disabled={muat}>{muat ? 'Memproses…' : 'Kirim tautan reset'}</button>
      {tautan && <p className="rounded-xl border border-line bg-surface p-3 text-sm">Mode demo — buka tautan: <Link className="text-brand-blue underline" href={tautan}>{tautan}</Link></p>}
      <p className="muted text-center text-sm"><Link href="/login" className="text-brand-blue hover:underline">Kembali ke login</Link></p>
    </form>
  );
}
