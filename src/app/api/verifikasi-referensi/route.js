import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ riwayat: [] });
  const db = getDb();
  return NextResponse.json({ riwayat: db.verifikasi.filter((v) => v.userId === user.id).slice(0, 20) });
}

export async function POST(req) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Belum masuk.' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const { verifikasiReferensiAction } = await import('@/server/actions/extra');
  const hasil = await verifikasiReferensiAction({ teks: body.teks || '' });
  return NextResponse.json(hasil);
}