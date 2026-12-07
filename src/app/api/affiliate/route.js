import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getDb, saveDb } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Perlu masuk.' }, { status: 401 });
  const { aksi } = await req.json().catch(() => ({}));
  const db = getDb();
  db.affiliate = db.affiliate || {};

  if (aksi === 'aktifkan') {
    if (!db.affiliate[user.id]) {
      const kode = (user.nama || 'mitra').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 6) + Math.floor(Math.random() * 900 + 100);
      db.affiliate[user.id] = { kode, klik: 0, pendaftar: 0, komisi: 0, saldo: 0, dicairkan: 0, persen: 10 };
      saveDb();
    }
    return NextResponse.json({ ok: true, data: db.affiliate[user.id] });
  }

  return NextResponse.json({ ok: true, data: db.affiliate[user.id] || null });
}
