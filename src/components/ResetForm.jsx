'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { toast } from '@/components/Toaster';

export default function ResetForm() {
  const sp = useSearchParams();
  const token = sp.get('token') || '';
  const [password, setPassword] = useState('');
  const [konfirmasi, setKonfirmasi] = useState('');
  const [pesan, setPesan] = useState('');
  const [muat, setMuat] = useState(false);
  async function kirim(e) {
    e.preventDefault();
    setPesan('');
    if (password.length < 8) { setPesan('Kata sandi minimal 8 karakter.'); return; }
    if (password !== konfirmasi) { setPesan('Konfirmasi kata sandi tidak cocok.'); return; }
    setMuat(true);
    try {
      const r = await fetch('/api/auth/reset-password', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token, password }) });
      const j = await r.json();
      if (!j.ok) { setPesan(j.error || 'Reset gagal.'); setMuat(false); return; }
      toast('Kata sandi diperbarui. Silakan masuk.', 'ok');
      window.location.href = j.redirect || '/login?reset=1';
    } catch { setPesan('Terjadi kesalahan jaringan.'); setMuat(false); }
  }
  return (
    <form onSubmit={kirim} className="space-y-4">
      {!token && <p className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-sm text-amber-800 dark:bg-amber-950 dark:text-amber-200">Token tidak ditemukan. Minta tautan reset baru.</p>}
      {pesan && <p className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">{pesan}</p>}
      <div><label className="label">Kata sandi baru</label><input type="password" required className="field" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
      <div><label className="label">Ulangi kata sandi</label><input type="password" required className="field" value={konfirmasi} onChange={(e) => setKonfirmasi(e.target.value)} /></div>
      <button className="btn-primary w-full" disabled={muat || !token}>{muat ? 'Menyimpan…' : 'Simpan kata sandi baru'}</button>
      <p className="muted text-center text-sm"><Link href="/login" className="text-brand-blue hover:underline">Kembali ke login</Link></p>
    </form>
  );
}
