import { NextResponse } from 'next/server';
import { getDb, saveDb } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Belum masuk.' }, { status: 401 });
  const db = getDb();
  return NextResponse.json({ pengaturan: db.pushSetting[user.id] || { chat: true, grup: true, proyek: true, affiliate: true } });
}

export async function POST(req) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Belum masuk.' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const db = getDb();
  db.pushSetting[user.id] = { ...(db.pushSetting[user.id] || {}), ...body };
  saveDb();
  return NextResponse.json({ ok: true, pengaturan: db.pushSetting[user.id] });
}