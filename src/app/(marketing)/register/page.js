import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth.js';
import AuthShell from '@/components/AuthShell';
import RegisterForm from '@/components/RegisterForm';

export const metadata = { title: 'Daftar' };
export const dynamic = 'force-dynamic';

export default async function RegisterPage() {
  const user = await getCurrentUser();
  if (user) redirect('/dashboard/member');
  return (
    <AuthShell judul="Buat akun Mantra Riset" sub="Gratis 3 kali brainstorming judul. Tanpa kartu kredit.">
      <RegisterForm />
    </AuthShell>
  );
}
