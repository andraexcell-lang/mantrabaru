import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import HubungkanClient from '@/components/HubungkanClient';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Hubungkan Plugin Word' };

// Live mengharuskan login dulu: /hubungkan -> 307 /login (redirect level halaman).
export default async function HubungkanPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/login');
  return <HubungkanClient />;
}
