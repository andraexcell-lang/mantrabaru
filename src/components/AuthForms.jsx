'use client';
import { useState } from 'react';
import Link from 'next/link';
import { toast } from '@/components/Toaster';

export function TurnstileSimulasi({ onToken }) {
  const [ok, setOk] = useState(false);
  const [loading, setLoading] = useState(false);
  const klik = () => {
    if (ok) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false); setOk(true);
      onToken('turnstile-demo.' + Math.random().toString(36).slice(2, 12));
    }, 700);
  };
  return (
    <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3">
      <div className="flex items-center gap-3">
        <button type="button" onClick={klik} aria-label="Verifikasi keamanan"
          className={`grid h-6 w-6 place-items-center rounded border-2 ${ok ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-400'}`}>
          {ok ? '✓' : ''}
        </button>
        <span className="text-sm">{loading ? 'Memeriksa…' : ok ? 'Verifikasi berhasil' : 'Verifikasi keamanan (Turnstile)'}</span>
      </div>
      <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-fg">Cloudflare</span>
    </div>
  );
}

export function GoogleButton({ href = '/api/auth/callback/google' }) {
  return (
    <a href={href} className="btn-ghost w-full">
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.65l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84Z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.05l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z"/></svg>
      Masuk dengan Google
    </a>
  );
}

export function FormLogin({ error, kode }) {
  const [email, setEmail] = useState('dedibusro5@gmail.com');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [pesan, setPesan] = useState(error ? (kode === 'turnstile' ? 'Selesaikan verifikasi keamanan terlebih dahulu.' : 'Email atau kata sandi salah.') : '');
  const [muat, setMuat] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setPesan('');
    if (!token) { setPesan('Selesaikan verifikasi keamanan (Turnstile) terlebih dahulu.'); return; }
    setMuat(true);
    try {
      const r = await fetch('/api/auth/callback/credentials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, password, 'cf-turnstile-response': token, callbackUrl: '/dashboard/member' }),
      });
      if (r.status === 401) {
        const j = await r.json().catch(() => ({}));
        setPesan(j.error || 'Email atau kata sandi salah.');
        setMuat(false); return;
      }
      toast('Berhasil masuk. Mengalihkan…', 'ok');
      window.location.href = '/dashboard/member';
    } catch {
      setPesan('Terjadi kesalahan jaringan.'); setMuat(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {pesan && <p className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">{pesan}</p>}
      <div>
        <label className="label">Email</label>
        <input type="email" required className="field" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
      </div>
      <div>
        <label className="label">Kata sandi</label>
        <input type="password" required className="field" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" placeholder="••••••••" />
      </div>
      <TurnstileSimulasi onToken={setToken} />
      <button className="btn-primary w-full" disabled={muat}>{muat ? 'Memproses…' : 'Masuk'}</button>
      <div className="flex items-center justify-between text-sm">
        <Link href="/lupa-password" className="text-brand-blue hover:underline">Lupa kata sandi?</Link>
        <Link href="/register" className="text-brand-blue hover:underline">Buat akun</Link>
      </div>
      <div className="relative py-1 text-center text-xs text-muted-fg"><span className="bg-card px-3">atau</span><hr className="absolute left-0 top-1/2 -z-10 w-full border-line" /></div>
      <GoogleButton />
      <Link href="/login?magic=1" className="btn-ghost w-full">Masuk dengan tautan email</Link>
      <p className="muted text-center text-xs">Akun demo: dedibusro5@gmail.com / 321penelitianku</p>
    </form>
  );
}

export function FormMagic() {
  const [email, setEmail] = useState('');
  const [tautan, setTautan] = useState('');
  const [muat, setMuat] = useState(false);
  async function kirim(e) {
    e.preventDefault(); setMuat(true);
    try {
      const r = await fetch('/api/auth/signin/email', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
      const j = await r.json();
      setTautan(j.tautan || '');
      toast(j.pesan || 'Tautan dibuat.', 'info');
    } catch { toast('Gagal membuat tautan.', 'error'); } finally { setMuat(false); }
  }
  return (
    <form onSubmit={kirim} className="space-y-4">
      <div><label className="label">Email terdaftar</label><input type="email" required className="field" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
      <button className="btn-primary w-full" disabled={muat}>{muat ? 'Mengirim…' : 'Kirim tautan masuk'}</button>
      {tautan && <p className="rounded-xl border border-line bg-surface p-3 text-sm">Mode demo — buka tautan: <Link className="text-brand-blue underline" href={tautan}>{tautan}</Link></p>}
      <Link href="/login" className="btn-ghost w-full">Kembali ke login</Link>
    </form>
  );
}
