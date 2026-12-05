import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { jalankanDanPotong } from '@/lib/alat';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const { kind, data = {} } = body || {};
  if (!kind) return NextResponse.json({ ok: false, error: 'Parameter "kind" wajib.' }, { status: 400 });
  const user = await getCurrentUser();
  const hasil = jalankanDanPotong(kind, data, user);
  if (!hasil.ok) return NextResponse.json(hasil, { status: hasil.code === 'KREDIT_KURANG' ? 402 : 400 });
  return NextResponse.json(hasil);
}
