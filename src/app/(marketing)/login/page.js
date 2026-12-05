import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth.js';
import AuthShell from '@/components/AuthShell';
import { FormLogin, FormMagic } from '@/components/AuthForms';

export const metadata = { title: 'Masuk' };
export const dynamic = 'force-dynamic';

export default async function LoginPage({ searchParams }) {
  const sp = await searchParams;
  const user = await getCurrentUser();
  if (user) redirect('/dashboard/member');
  const magic = sp?.magic === '1';
  return (
    <AuthShell judul={magic ? 'Masuk dengan tautan email' : 'Masuk ke akun Anda'} sub={magic ? 'Kami akan mengirim tautan sekali pakai ke email Anda.' : 'Lanjutkan penelitian Anda dari tempat Anda berhenti.'}>
      {magic ? <FormMagic /> : <FormLogin error={sp?.error} kode={sp?.code} />}
    </AuthShell>
  );
}
