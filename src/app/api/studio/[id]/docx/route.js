import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { buildDocxNaskah } from '@/lib/docx-naskah';
import { bacaBerkasEdit } from '@/lib/ooffice';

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

  // Kalau naskah pernah disunting langsung di ONLYOFFICE, salinan tersimpannya yang
  // diunduh (versi terkini) supaya hasil unduhan sama dengan isi editor. Versi
  // bersih tetap dihasilkan oleh mesin DOCX dari isi Studio.
  const tersimpan = bersih ? null : bacaBerkasEdit(id, versi);

  const nama = String(p.judul || 'naskah')
    .slice(0, 60)
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const akhiran = bersih ? '-bersih' : '';

  const buf = tersimpan || (await buildDocxNaskah(p, { versi, bersih })).buf;

  return new NextResponse(buf, {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'Content-Disposition': `attachment; filename="${nama}${akhiran}.docx"`,
      'Content-Length': String(buf.length),
      'Cache-Control': 'no-store',
    },
  });
}