import { getCurrentUser } from '@/lib/auth.js';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import WhatsAppBubble from '@/components/WhatsAppBubble';

export default async function MarketingLayout({ children }) {
  const user = await getCurrentUser();
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteNav masuk={!!user} nama={user?.nama || ''} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <WhatsAppBubble nomor="6285624948716" text="Halo Admin Mantra Riset, saya ingin bertanya." />
    </div>
  );
}

export const dynamic = 'force-dynamic';
