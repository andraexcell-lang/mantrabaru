import { NextResponse } from 'next/server';
import { getDb, saveDb, now, uid } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const OPTIONS = async () => new NextResponse(null, { status: 204 });

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const db = getDb();
  db.metaEvents.unshift({ id: uid('mt'), nama: body.event || 'PageView', data: body.data || {}, at: now() });
  if (db.metaEvents.length > 300) db.metaEvents.length = 300;
  saveDb();
  return NextResponse.json({ ok: true, pixel: '1121882863702549' });
}