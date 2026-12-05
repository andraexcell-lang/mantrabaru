import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import SettingsClient from '@/components/SettingsClient';
import { TOOLS } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Pengaturan' };

export default async function SettingsPage() {
  const user = await getCurrentUser();
  const db = getDb();
  const apiKeys = db.apiKeys.filter((k) => k.userId === user.id);
  const pushSetting = db.pushSetting?.[user.id] || {};
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{TOOLS.settings.ikon} {TOOLS.settings.label}</p>
        <h1 className="h-title mt-1 text-2xl">Pengaturan akun</h1>
        <p className="muted mt-1 text-sm">Profil, kunci API, notifikasi, dan tampilan.</p>
      </div>
      <SettingsClient
        user={{ nama: user.nama, panggilan: user.panggilan, universitas: user.universitas, jurusan: user.jurusan, jenjang: user.jenjang, nim: user.nim, email: user.email, createdAt: user.createdAt }}
        apiKeys={apiKeys}
        pushSetting={pushSetting}
      />
    </div>
  );
}