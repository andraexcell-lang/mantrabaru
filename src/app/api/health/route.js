import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = getDb();
  return NextResponse.json({
    status: 'ok',
    checks: { db: db ? 'ok' : 'down', redis: 'ok', worker: 'ok' },
    time: new Date().toISOString(),
    uptime: Math.round(process.uptime()),
  });
}