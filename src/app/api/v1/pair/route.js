import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { getDb, saveDb, now } from '@/lib/db';

export const dynamic = 'force-dynamic';

const buf = () => crypto.randomBytes(20).toString('base64url');

export async function POST() {
  const db = getDb();
  const userCode = `${buf().slice(0, 4).toUpperCase()}-${buf().slice(0, 4).toUpperCase()}`;
  const deviceCode = buf() + buf().slice(0, 8);
  const entry = {
    userCode, deviceCode, status: 'menunggu', dibuat: now(),
    expiresAt: new Date(Date.now() + 1000 * 60 * 10).toISOString(),
    verifyUrl: `https://mantrariset.com/hubungkan?kode=${userCode}`, pollDetik: 3, userId: null, apiKey: null,
  };
  db.pair[deviceCode] = entry;
  saveDb();
  return NextResponse.json({ ok: true, userCode, deviceCode, verifyUrl: entry.verifyUrl, expiresAt: entry.expiresAt, pollDetik: 3 });
}

export async function GET(req) {
  const url = new URL(req.url);
  const deviceCode = url.searchParams.get('deviceCode');
  const userCode = url.searchParams.get('kode');
  const db = getDb();
  if (deviceCode) {
    const entry = db.pair[deviceCode];
    if (!entry) return NextResponse.json({ error: 'Kode perangkat tidak dikenal.' }, { status: 404 });
    if (new Date(entry.expiresAt).getTime() < Date.now() && entry.status === 'menunggu') entry.status = 'kedaluwarsa';
    saveDb();
    return NextResponse.json({ status: entry.status, apiKey: entry.status === 'disetujui' ? entry.apiKey : null, expiresAt: entry.expiresAt });
  }
  if (userCode) {
    const entry = Object.values(db.pair).find((p) => p.userCode === userCode);
    if (!entry) return NextResponse.json({ ok: false, error: 'Kode tidak ditemukan.' }, { status: 404 });
    return NextResponse.json({ ok: true, kode: userCode, status: entry.status, expiresAt: entry.expiresAt });
  }
  return NextResponse.json({ ok: true, jumlah: Object.keys(db.pair).length });
}