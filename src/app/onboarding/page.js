import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import OnboardingWizard from '@/components/OnboardingWizard';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Onboarding' };

export default async function OnboardingPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/login?callbackUrl=/onboarding');
  return (
    <div className="container-x flex min-h-screen items-center justify-center py-12">
      <div className="w-full">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">Mantra Riset</p>
          <p className="h-title mt-1 text-2xl">Siapkan ruang kerja Anda</p>
        </div>
        <OnboardingWizard user={{ panggilan: user.panggilan, universitas: user.universitas, jurusan: user.jurusan, jenjang: user.jenjang, nim: user.nim }} />
      </div>
    </div>
  );
}