import { NextResponse } from 'next/server';
import { getDb, saveDb, now, uid } from '@/lib/db';
import { susunProyekCoba } from '@/lib/coba';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const db = getDb();
  const id = uid('');
  const { proyek, daftarPustaka } = susunProyekCoba(body);
  proyek.id = id;
  db.cobaSesi = db.cobaSesi || [];
  db.cobaSesi.unshift({ id, proyek, daftarPustaka, email: body.email || null, at: now() });
  saveDb();
  return NextResponse.json({ ok: true, id, redirect: `/coba/proyek/${id}` });
}
