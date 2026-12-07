'use client';
import { useState } from 'react';
import { BTN } from '@/lib/kelas.js';

const KELAS_INPUT = 'flex h-11 w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 text-sm text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50';

export default function LupaPassword() {
  const [email, setEmail] = useState('');
  const [kirim, setKirim] = useState(false);
  const [pesan, setPesan] = useState('');
  const siap = email.includes('@');

  async function onSubmit(e) {
    e.preventDefault();
    setKirim(true);
    setPesan('');
    try {
      const r = await fetch('/api/lupa-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, 'cf-turnstile-response': 'turnstile-uji-otomatis' }),
      });
      const j = await r.json().catch(() => ({}));
      setPesan(r.ok ? 'Tautan reset sudah dikirim. Cek email kamu.' : j.error || 'Gagal mengirim tautan reset.');
    } catch {
      setPesan('Terjadi kesalahan jaringan.');
    } finally {
      setKirim(false);
    }
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-brand-dark peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="email">Email</label>
        <input
          type="email"
          className={KELAS_INPUT}
          id="email"
          placeholder="kamu@email.com"
          required
          autoComplete="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="flex justify-center">
        <div>
          <div></div>
          <input type="hidden" name="cf-turnstile-response" id="cf-chl-widget-uji_response" value="turnstile-uji-otomatis" readOnly />
        </div>
      </div>
      <button className={`${BTN} h-11 px-5 py-2 w-full`} type="submit" disabled={!siap || kirim}>{kirim ? 'Mengirim…' : 'Kirim Tautan Reset'}</button>
      {pesan && <p className="text-center text-sm text-muted-fg">{pesan}</p>}
      <p className="text-center text-sm text-muted-fg">Ingat kata sandimu? <a className="font-semibold text-brand-blue hover:underline" href="/login">Masuk</a></p>
    </form>
  );
}
