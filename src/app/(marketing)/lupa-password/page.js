import AuthShell from '@/components/AuthShell';
import LupaPasswordForm from '@/components/LupaPasswordForm';

export const metadata = { title: 'Lupa Kata Sandi' };

export default function Page() {
  return (
    <AuthShell judul="Lupa kata sandi?" sub="Masukkan email Anda; kami kirim tautan reset yang berlaku 20 menit.">
      <LupaPasswordForm />
    </AuthShell>
  );
}
