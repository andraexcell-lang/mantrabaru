import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { saldo } from '@/lib/kredit';
import ProyekBaruForm from '@/components/ProyekBaruForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Proyek Baru' };

export default async function ProyekBaruPage() {
  const user = await getCurrentUser();
  const kreditSaldo = user ? saldo(user.id) : 0;
  const profil = user
    ? { id: user.id, nama: user.nama, email: user.email, nim: user.nim, jenjang: user.jenjang, universitas: user.universitas, jurusan: user.jurusan, fakultas: user.fakultas }
    : null;
  return (
    <div className="mx-auto max-w-6xl">
      <Link href="/dashboard/member/proyek" className="muted text-xs">← Kembali ke proyek</Link>
      <h1 className="h-title mt-2 text-2xl">Buat Proyek Skripsi</h1>
      <p className="muted mt-1 text-sm">Isi semua bagian di satu halaman. Isianmu langsung tampil di pratinjau sampul.</p>
      <p className="mb-5 mt-1 text-xs"><Link href="/dashboard/member/pedoman-kampus" className="font-semibold text-brand-blue">Pakai pedoman kampusmu dari katalog</Link></p>
      <ProyekBaruForm user={profil} kreditSaldo={kreditSaldo} />
    </div>
  );
}
