import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth.js';
import { getDb } from '@/lib/db.js';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';

export default async function MarketingLayout({ children }) {
  const user = await getCurrentUser();
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav masuk={!!user} nama={user?.nama || ''} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

export const dynamic = 'force-dynamic';
