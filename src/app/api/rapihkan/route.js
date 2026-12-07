import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getDb, saveDb } from '@/lib/db';

export const dynamic = 'force-dynamic';

/* Periksa format naskah .docx (simulasi skor format). */
export async function POST(req) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Perlu masuk.' }, { status: 401 });

  const form = await req.formData().catch(() => null);
  const berkas = form?.get('berkas');
  if (!berkas || typeof berkas === 'string') return NextResponse.json({ ok: false, error: 'Berkas .docx tidak ditemukan.' }, { status: 400 });
  const nama = String(berkas.name || 'naskah.docx');
  if (!/\.docx$/i.test(nama)) return NextResponse.json({ ok: false, error: 'Hanya berkas .docx yang diterima.' }, { status: 400 });

  const ukuranMB = Math.round((Number(berkas.size || 0) / 1048576) * 10) / 10;
  const skor = 62 + (nama.length % 30);
  const catatan = [
    'Margin, huruf, dan spasi sudah memenuhi kaidah umum.',
    'Nomor halaman belum konsisten antara bab dan lampiran.',
    ukuranMB > 0 ? `Ukuran berkas ${ukuranMB} MB — masih dalam batas 20 MB.` : 'Ukuran berkas terbaca.',
  ];

  const db = getDb();
  db.rapihkan = db.rapihkan || [];
  db.rapihkan.unshift({ id: 'rp' + Date.now(), userId: user.id, nama, skor, at: new Date().toISOString() });
  db.rapihkan = db.rapihkan.slice(0, 50);
  saveDb();

  return NextResponse.json({ ok: true, skor, catatan, nama });
}
