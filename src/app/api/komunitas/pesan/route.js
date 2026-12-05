import { NextResponse } from 'next/server';
import { getDb, saveDb, now, uid } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Belum masuk.' }, { status: 401 });
  const grupId = new URL(req.url).searchParams.get('grupId') || 'g-umum';
  const db = getDb();
  const pesan = db.komunitas.pesan.filter((m) => m.grupId === grupId).slice(-80);
  return NextResponse.json({ ok: true, grupId, pesan });
}

export async function POST(req) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Belum masuk.' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const teks = String(body.teks || '').trim().slice(0, 2000);
  if (!teks) return NextResponse.json({ error: 'Pesan kosong.' }, { status: 400 });
  const db = getDb();
  const m = { id: uid('m'), grupId: body.grupId || 'g-umum', userId: user.id, nama: user.nama, teks, at: now() };
  db.komunitas.pesan.push(m);
  if (db.komunitas.pesan.length > 1000) db.komunitas.pesan.splice(0, db.komunitas.pesan.length - 1000);
  saveDb();
  return NextResponse.json({ ok: true, pesan: m });
}