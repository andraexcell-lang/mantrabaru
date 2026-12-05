import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(_req, { params }) {
  const { id } = await params;
  const user = await getCurrentUser();
  const db = getDb();
  const ppt = db.pptHistory.find((p) => p.id === id);
  if (!ppt) return NextResponse.json({ error: 'Riwayat tidak ditemukan.' }, { status: 404 });
  if (user && ppt.userId !== user.id) return NextResponse.json({ error: 'Tidak berhak.' }, { status: 403 });
  return NextResponse.json({ ok: true, ppt });
}

export async function DELETE(_req, { params }) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Belum masuk.' }, { status: 401 });
  const db = getDb();
  const i = db.pptHistory.findIndex((p) => p.id === id && p.userId === user.id);
  if (i >= 0) db.pptHistory.splice(i, 1);
  return NextResponse.json({ ok: i >= 0 });
}