import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

// Versi build dipakai klien untuk mendeteksi rilis baru (PemberitahuanVersi)
export async function GET() {
  const versi = process.env.NEXT_PUBLIC_VERSI || 'c2b043ee879c';
  return NextResponse.json({ versi, dibangun: '2026-12-05T00:00:00.000Z', catatan: 'Rilis replika 1.0 — seluruh modul aktif.' });
}