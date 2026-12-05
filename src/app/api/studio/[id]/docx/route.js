import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { buildDocx } from '@/lib/docx';

export const dynamic = 'force-dynamic';

export async function GET(req, ctx) {
  const { id } = await ctx.params;
  const user = await getCurrentUser();
  const db = getDb();
  const p = db.proyek.find((x) => x.id === id);
  if (!p) return NextResponse.json({ error: 'Proyek tidak ditemukan.' }, { status: 404 });
  if (user && p.userId !== user.id) return NextResponse.json({ error: 'Tidak berhak.' }, { status: 403 });

  const sections = [];
  p.bab.forEach((b) => {
    sections.push({ heading: `BAB ${romawi(b.nomor)} — ${b.judul.toUpperCase()}`, paragraphs: [] });
    b.sub.forEach((s) => {
      sections.push({ heading: s.judul, paragraphs: [s.konten || '(belum digenerate)'] });
    });
  });

  const buf = await buildDocx({
    title: p.judul.toUpperCase(),
    meta: [`${p.jenis} — ${p.jenjang}`, p.kampus || '', p.jurusan || ''],
    sections,
    font: (p.setelan?.font || 'Times New Roman 12').replace(/\s*\d+$/, ''),
    spacing: p.setelan?.spasi === 2 ? 480 : 360,
  });

  return new NextResponse(buf, {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'Content-Disposition': `attachment; filename="${p.judul.slice(0, 60).replace(/[^a-zA-Z0-9]+/g, '-')}.docx"`,
    },
  });
}

function romawi(n) {
  return ['', 'I', 'II', 'III', 'IV', 'V', 'VI'][n] || String(n);
}