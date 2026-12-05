import { NextResponse } from 'next/server';
import { getDb, saveDb, now, uid } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Belum masuk.' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const db = getDb();
  if (!db.push.some((p) => p.userId === user.id && p.endpoint === body.endpoint)) {
    db.push.push({ id: uid('ps'), userId: user.id, endpoint: body.endpoint || 'demo-endpoint', kunci: body.keys || {}, at: now() });
  }
  saveDb();
  return NextResponse.json({ ok: true, terdaftar: true });
}

export async function DELETE() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Belum masuk.' }, { status: 401 });
  const db = getDb();
  db.push = db.push.filter((p) => p.userId !== user.id);
  saveDb();
  return NextResponse.json({ ok: true, terdaftar: false });
}