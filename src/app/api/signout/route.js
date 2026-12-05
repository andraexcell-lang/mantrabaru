import { NextResponse } from 'next/server';
import { SESSION_COOKIE } from '@/lib/auth';
import { getDb, saveDb } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({ ok: true });
}

export async function POST(req) {
  const db = getDb();
  const t = req.cookies.get(SESSION_COOKIE)?.value;
  if (t) delete db.sessions[t];
  saveDb();
  const res = NextResponse.json({ ok: true, redirect: '/' });
  res.cookies.delete(SESSION_COOKIE);
  return res;
}