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
    <div className="mx-auto max-w-4xl">
      <Link href="/dashboard/member/proyek" className="muted text-xs">← Kembali ke proyek</Link>
      <h1 className="h-title mt-2 text-2xl">Proyek Baru</h1>
      <p className="muted mb-5 mt-1 text-sm">Isi empat bagian berikut. Kerangka bab dibuat otomatis sesuai cakupan; kredit dipotong per bab saat bab itu ditulis.</p>
      <ProyekBaruForm user={profil} kreditSaldo={kreditSaldo} />
    </div>
  );
}
