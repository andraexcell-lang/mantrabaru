'use server';
import { revalidatePath } from 'next/cache';
import { getDb, saveDb, now, uid } from '@/lib/db';
import { getCurrentUser, destroySession } from '@/lib/auth';

export async function logoutAction() {
  await destroySession();
  revalidatePath('/');
  return { ok: true, redirect: '/' };
}

export async function recordConsentAction({ syarat = true, privasi = true } = {}) {
  const user = await getCurrentUser();
  const db = getDb();
  db.events.unshift({ id: uid('ev'), jenis: 'consent', userId: user?.id || null, syarat, privasi, at: now() });
  if (user) {
    const u = db.users.find((x) => x.id === user.id);
    if (u) u.consent = { syarat, privasi, at: now() };
  }
  saveDb();
  return { ok: true };
}

export async function simpanOnboardingAction(data = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const u = db.users.find((x) => x.id === user.id);
  Object.assign(u, {
    panggilan: data.panggilan || u.panggilan,
    universitas: data.universitas || u.universitas,
    jurusan: data.jurusan || u.jurusan,
    jenjang: data.jenjang || u.jenjang,
    nim: data.nim || u.nim,
    onboarding: true,
  });
  saveDb();
  revalidatePath('/dashboard/member');
  return { ok: true };
}