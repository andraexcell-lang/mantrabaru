'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function Verifikasi() {
  const sp = useSearchParams();
  const token = sp.get('token') || '';
  const [status, setStatus] = useState('memeriksa');
  useEffect(() => {
    if (!token) { setStatus('tidak-ada-token'); return; }
    // Tautan verifikasi meneruskan token ke endpoint Auth.js
    window.location.href = `/api/auth/tautan?token=${encodeURIComponent(token)}`;
  }, [token]);
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <p className="h-title text-2xl">Tautan verifikasi</p>
      <p className="muted mt-3">
        {status === 'tidak-ada-token' ? 'Token tidak ditemukan pada tautan ini.' : 'Memverifikasi dan mengarahkan Anda ke dasbor…'}
      </p>
      <Link href="/login" className="btn-ghost mt-6">Ke halaman masuk</Link>
    </div>
  );
}
