import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center px-6">
      <div className="text-center">
        <p className="h-title text-7xl text-brand-blue">404</p>
        <h1 className="h-title mt-3 text-2xl">Halaman tidak ditemukan</h1>
        <p className="muted mt-2">Tautan yang Anda buka mungkin sudah dipindahkan atau tidak pernah ada.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="btn-primary">Ke beranda</Link>
          <Link href="/dashboard/member" className="btn-ghost">Buka dasbor</Link>
        </div>
      </div>
    </div>
  );
}
