import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth.js';
import AuthShell from '@/components/AuthShell';
import RegisterForm from '@/components/RegisterForm';

export const metadata = { title: 'Daftar' };
export const dynamic = 'force-dynamic';

export default async function DaftarPage() {
  const user = await getCurrentUser();
  if (user) redirect('/dashboard/member');
  return (
    <AuthShell judul="Daftar sekarang" sub="Pilih paket setelah akun dibuat — Anda bisa berhenti kapan saja.">
      <RegisterForm />
    </AuthShell>
  );
}
