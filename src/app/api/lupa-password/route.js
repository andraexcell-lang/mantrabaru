import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db.js';

export const dynamic = 'force-dynamic';

/* Kirim tautan reset kata sandi (simulasi replika). */
export async function POST(req) {
  const { email, 'cf-turnstile-response': token } = await req.json().catch(() => ({}));
  if (!email) return NextResponse.json({ error: 'Email wajib diisi.' }, { status: 400 });
  if (!token || String(token).length < 8) return NextResponse.json({ error: 'Verifikasi keamanan gagal.' }, { status: 400 });

  const db = getDb();
  const user = (db.users || []).find((u) => u.email === String(email).toLowerCase());
  if (user) {
    db.resetToken = db.resetToken || {};
    db.resetToken[user.email] = { token: 'reset-' + Math.random().toString(36).slice(2), at: Date.now() };
  }
  return NextResponse.json({ ok: true, pesan: 'Tautan reset sudah dikirim.' });
}
