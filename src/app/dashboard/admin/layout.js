import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth.js';
import AdminShell from '@/components/AdminShell';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Panel Admin' };

// Gerbang ROLE: hanya role 'admin' yang boleh masuk.
// Non-admin (member) tetap 307 -> /dashboard/member supaya perilaku member = live.
export default async function AdminLayout({ children }) {
  const user = await getCurrentUser();
  if (!user) redirect('/login?callbackUrl=/dashboard/admin');
  if (user.role !== 'admin') redirect('/dashboard/member');
  return <AdminShell user={{ nama: user.nama, email: user.email }}>{children}</AdminShell>;
}