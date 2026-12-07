import LupaPasswordLive from '@/components/LupaPasswordLive';

export const metadata = { title: 'Lupa Kata Sandi' };

export default function Page() {
  return (
    <div className="w-full max-w-md">
      <div className="rounded-card border-kotak border-line bg-card shadow-soft">
        <div className="flex flex-col gap-1.5 p-6">
          <h3 className="text-xl font-heading leading-tight text-brand-dark">Lupa kata sandi?</h3>
          <p className="text-sm text-muted-fg">Masukkan email akunmu. Kami akan mengirim tautan untuk mengatur ulang kata sandi.</p>
        </div>
        <div className="p-6 pt-0">
          <LupaPasswordLive />
        </div>
      </div>
    </div>
  );
}
