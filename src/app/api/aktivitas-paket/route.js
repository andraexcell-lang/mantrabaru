import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await getCurrentUser();
  const db = getDb();
  db.kunjungan = (db.kunjungan || 0) + 1;
  if (!user) {
    return NextResponse.json({ melihat: 0, membayar: 0, pembelian: [] });
  }
  const trx = db.transaksi.filter((t) => t.userId === user.id);
  return NextResponse.json({
    melihat: db.kunjungan % 37 + 1,
    membayar: trx.filter((t) => t.status === 'menunggu').length,
    pembelian: trx.filter((t) => t.status === 'berhasil').map((t) => ({ orderId: t.orderId, paketId: t.paketId, nominal: t.nominal, at: t.at })),
  });
}