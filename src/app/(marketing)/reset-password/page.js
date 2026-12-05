import { Suspense } from 'react';
import AuthShell from '@/components/AuthShell';
import ResetForm from '@/components/ResetForm';

export const metadata = { title: 'Reset Kata Sandi' };

export default function Page() {
  return (
    <AuthShell judul="Atur kata sandi baru" sub="Pilih kata sandi yang kuat dan mudah Anda ingat.">
      <Suspense fallback={<p className="muted">Memuat…</p>}><ResetForm /></Suspense>
    </AuthShell>
  );
}
