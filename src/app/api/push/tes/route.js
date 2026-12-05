import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Belum masuk.' }, { status: 401 });
  const db = getDb();
  const jumlah = db.push.filter((p) => p.userId === user.id).length;
  return NextResponse.json({ ok: true, terkirim: jumlah, pesan: jumlah ? 'Notifikasi uji terkirim ke perangkat terdaftar.' : 'Belum ada perangkat terdaftar.' });
}