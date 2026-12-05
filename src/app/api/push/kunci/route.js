import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

// Kunci publik VAPID (contoh; produksi: hasil webpush.generateVAPIDKeys())
const KUNCI = 'BEl62iUYgUivxIkv69yViEuiBIa-Ib9-SkvMeAtA3LFgDzkrxZJjSgSnfckjBJuBkr3qBUYIHBQFLXYp5Nksh8U';

export async function GET() {
  const user = await getCurrentUser();
  const db = getDb();
  const setelan = (user && db.pushSetting[user.id]) || { chat: true, grup: true, proyek: true, affiliate: true };
  const terdaftar = !!(user && db.push.some((p) => p.userId === user.id));
  return NextResponse.json({ kunci: KUNCI, boleh: true, pengaturan: setelan, terdaftar });
}