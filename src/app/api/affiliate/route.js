import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getDb, saveDb } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Perlu masuk.' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const { aksi } = body;
  const db = getDb();
  db.affiliate = db.affiliate || {};

  if (aksi === 'aktifkan') {
    if (!db.affiliate[user.id]) {
      const kode = (user.nama || 'mitra').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 6) + Math.floor(Math.random() * 900 + 100);
      db.affiliate[user.id] = { kode, klik: 0, pendaftar: 0, komisi: 0, saldo: 0, dicairkan: 0, persen: 10, omsetBulan: 0 };
      saveDb();
    }
    return NextResponse.json({ ok: true, data: db.affiliate[user.id] });
  }

  if (aksi === 'rekening') {
    const af = db.affiliate[user.id];
    if (!af) return NextResponse.json({ ok: false, error: 'Akun affiliate belum aktif.' }, { status: 400 });
    const { bank, no, nama } = arguments[0]?.rekening || {};
    af.rekening = { bank: bank || 'BCA', no: String(no || '').trim(), nama: String(nama || '').trim() };
    saveDb();
    return NextResponse.json({ ok: true, data: af });
  }

  return NextResponse.json({ ok: true, data: db.affiliate[user.id] || null });
}
