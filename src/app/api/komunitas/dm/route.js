import { NextResponse } from 'next/server';
import { getDb, saveDb, now, uid } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Belum masuk.' }, { status: 401 });
  const db = getDb();
  db.dm = db.dm || [
    { id: 'dm1', dari: 'u-nadia', ke: 'u-dedi', teks: 'Dedi, template Bab III kamu boleh dibagi?', at: '2026-12-05T09:31:00.000Z', dibaca: false },
    { id: 'dm2', dari: 'u-dedi', ke: 'u-nadia', teks: 'Boleh, nanti saya kirim lewat Grup Diskusi ya.', at: '2026-12-05T09:34:00.000Z', dibaca: true },
  ];
  saveDb();
  const dengan = new URL(req.url).searchParams.get('dengan');
  const pesan = db.dm.filter((m) => (m.dari === user.id || m.ke === user.id) && (!dengan || m.dari === dengan || m.ke === dengan));
  return NextResponse.json({ pesan, lawanBicara: [...new Set(db.dm.flatMap((m) => [m.dari, m.ke]))].filter((x) => x !== user.id) });
}

export async function POST(req) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Belum masuk.' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const db = getDb();
  db.dm = db.dm || [];
  const m = { id: uid('dm'), dari: user.id, ke: body.ke || 'u-nadia', teks: String(body.teks || '').slice(0, 1000), at: now(), dibaca: false };
  db.dm.push(m);
  saveDb();
  return NextResponse.json({ ok: true, pesan: m });
}