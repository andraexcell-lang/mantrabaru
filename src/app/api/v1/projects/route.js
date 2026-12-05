import { NextResponse } from 'next/server';
import { getDb, saveDb, now, uid } from '@/lib/db';
import { verifyApiKey } from '@/lib/auth';
import { generateSubbab } from '@/lib/ai';
import { potongKredit } from '@/lib/kredit';

export const dynamic = 'force-dynamic';

function auth(req) {
  return verifyApiKey(req.headers.get('x-api-key') || req.headers.get('authorization'));
}

export async function GET(req) {
  const user = auth(req);
  if (!user) return NextResponse.json({ error: 'Kunci API tidak sah.' }, { status: 401 });
  const db = getDb();
  const proyek = db.proyek.filter((p) => p.userId === user.id).map((p) => ({
    id: p.id, judul: p.judul, jenjang: p.jenjang, metode: p.metode, progres: p.progres, diperbarui: p.diperbarui,
    bab: p.bab.map((b) => ({ nomor: b.nomor, judul: b.judul, sub: b.sub.map((s) => ({ id: s.id, judul: s.judul, status: s.status })) })),
  }));
  return NextResponse.json({ ok: true, akun: user.email, jumlah: proyek.length, proyek });
}

export async function POST(req) {
  const user = auth(req);
  if (!user) return NextResponse.json({ error: 'Kunci API tidak sah.' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const db = getDb();
  const p = db.proyek.find((x) => x.id === body.proyekId && x.userId === user.id);
  if (!p) return NextResponse.json({ error: 'Proyek tidak ditemukan.' }, { status: 404 });
  const b = p.bab.find((x) => String(x.nomor) === String(body.bab));
  const s = b?.sub.find((x) => (body.subId ? x.id === body.subId : x.status === 'kosong'));
  if (!s) return NextResponse.json({ error: 'Sub-bab tidak tersedia.' }, { status: 400 });
  try { potongKredit(user.id, s.kredit, `Word Add-in: ${s.judul}`); }
  catch (e) { return NextResponse.json({ error: e.message }, { status: 402 }); }
  s.konten = generateSubbab({ proyek: p, bab: b.nomor, sub: s.judul, arahan: body.arahan || '' });
  s.status = 'draf';
  p.diperbarui = now();
  saveDb();
  return NextResponse.json({ ok: true, subId: s.id, judul: s.judul, konten: s.konten, kredit: s.kredit, sisaKredit: db.kredit[user.id].saldo });
}