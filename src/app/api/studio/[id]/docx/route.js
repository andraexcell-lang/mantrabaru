import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { buildDocxNaskah } from '@/lib/docx-naskah';

export const dynamic = 'force-dynamic';

// Ekspor naskah lengkap: halaman judul, halaman depan, daftar isi, bab, tabel,
// daftar pustaka, lampiran, dan nomor halaman — setara "Unduh Word" di live.
export async function GET(req, ctx) {
  const { id } = await ctx.params;
  const user = await getCurrentUser();
  const db = getDb();
  const p = db.proyek.find((x) => x.id === id);
  if (!p) return NextResponse.json({ error: 'Proyek tidak ditemukan.' }, { status: 404 });
  if (user && p.userId !== user.id) return NextResponse.json({ error: 'Tidak berhak.' }, { status: 403 });

  const url = new URL(req.url);
  const bersih = url.searchParams.get('bersih') === '1';
  const versi = Number(p.wordVersi || 1);

  const { buf } = await buildDocxNaskah(p, { versi, bersih });

  const nama = String(p.judul || 'naskah')
    .slice(0, 60)
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const akhiran = bersih ? '-bersih' : '';

  return new NextResponse(buf, {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'Content-Disposition': `attachment; filename="${nama}${akhiran}.docx"`,
      'Cache-Control': 'no-store',
    },
  });
}