import { NextResponse } from 'next/server';
import { getDb, saveDb, now, uid } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const db = getDb();
  db.events.unshift({ id: uid('ev'), jenis: body.jenis || 'klien', data: body.data || {}, at: now() });
  if (db.events.length > 500) db.events.length = 500;
  saveDb();
  return NextResponse.json({ ok: true });
}