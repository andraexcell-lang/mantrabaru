'use client';
import { useState } from 'react';
import Link from 'next/link';
import { toast } from '@/components/Toaster';
import { TurnstileSimulasi, GoogleButton } from '@/components/AuthForms';

export default function RegisterForm() {
  const [f, setF] = useState({ nama: '', email: '', password: '', universitas: '', jurusan: '', jenjang: 'S1', syarat: false, privasi: false });
  const [token, setToken] = useState('');
  const [pesan, setPesan] = useState('');
  const [muat, setMuat] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  async function submit(e) {
    e.preventDefault();
    setPesan('');
    if (!f.syarat || !f.privasi) { setPesan('Centang persetujuan Syarat & Ketentuan serta Kebijakan Privasi.'); return; }
    if (!token) { setPesan('Selesaikan verifikasi keamanan (Turnstile).'); return; }
    setMuat(true);
    try {
      const r = await fetch('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...f, turnstile: token }) });
      const j = await r.json();
      if (!j.ok) { setPesan(j.error || 'Pendaftaran gagal.'); setMuat(false); return; }
      toast('Akun dibuat. Ayo lengkapi profil.', 'ok');
      window.location.href = j.redirect || '/onboarding';
    } catch { setPesan('Terjadi kesalahan jaringan.'); setMuat(false); }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {pesan && <p className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">{pesan}</p>}
      <div><label className="label">Nama lengkap</label><input required className="field" value={f.nama} onChange={set('nama')} /></div>
      <div><label className="label">Email</label><input type="email" required className="field" value={f.email} onChange={set('email')} /></div>
      <div><label className="label">Kata sandi</label><input type="password" required minLength={8} className="field" value={f.password} onChange={set('password')} placeholder="Minimal 8 karakter" /></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label">Universitas</label><input className="field" value={f.universitas} onChange={set('universitas')} /></div>
        <div><label className="label">Jurusan</label><input className="field" value={f.jurusan} onChange={set('jurusan')} /></div>
      </div>
      <div><label className="label">Jenjang</label>
        <select className="field" value={f.jenjang} onChange={set('jenjang')}>{['S1', 'S2', 'S3', 'Dosen'].map((o) => <option key={o}>{o}</option>)}</select>
      </div>
      <TurnstileSimulasi onToken={setToken} />
      <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={f.syarat} onChange={set('syarat')} className="mt-1" /><span>Saya menyetujui <Link href="/syarat" className="text-brand-blue underline">Syarat &amp; Ketentuan</Link>.</span></label>
      <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={f.privasi} onChange={set('privasi')} className="mt-1" /><span>Saya menyetujui <Link href="/privasi" className="text-brand-blue underline">Kebijakan Privasi</Link>.</span></label>
      <button className="btn-primary w-full" disabled={muat}>{muat ? 'Membuat akun…' : 'Buat akun gratis'}</button>
      <div className="relative py-1 text-center text-xs text-muted-fg"><span className="bg-card px-3">atau</span><hr className="absolute left-0 top-1/2 -z-10 w-full border-line" /></div>
      <GoogleButton />
      <p className="muted text-center text-sm">Sudah punya akun? <Link href="/login" className="text-brand-blue hover:underline">Masuk</Link></p>
    </form>
  );
}
