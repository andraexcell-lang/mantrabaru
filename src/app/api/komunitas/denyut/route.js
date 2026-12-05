import { NextResponse } from 'next/server';
import { getDb, saveDb, now } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await getCurrentUser();
  const db = getDb();
  db.presence = db.presence || {};
  if (user) db.presence[user.id] = Date.now();
  const aktif = Object.values(db.presence).filter((t) => Date.now() - t < 70000).length;
  saveDb();
  return NextResponse.json({ online: Math.max(1, aktif), aktif: !!user, nama: user?.nama || null, waktu: now() });
}

export async function POST() {
  return GET();
}