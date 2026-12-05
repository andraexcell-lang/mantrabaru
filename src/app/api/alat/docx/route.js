import { NextResponse } from 'next/server';
import { authUser, err } from '@/lib/api';
import { buildDocx } from '@/lib/docx';

export const dynamic = 'force-dynamic';

/** Ubah hasil alat apa pun (html/teks) menjadi berkas DOCX siap unduh. */
export async function POST(req) {
  const user = await authUser();
  if (!user) return err('Belum masuk.', 401);
  const body = await req.json().catch(() => ({}));
  const judul = String(body.judul || 'Dokumen Mantra Riset');
  const html = String(body.html || body.teks || '');
  if (!html.trim()) return err('Tidak ada isi dokumen.');

  const tampak = html.replace(/<\/p>|<\/li>|<\/h[1-6]>/gi, '\n').replace(/<br\s*\/?>/gi, '\n');
  const bagian = tampak
    .split(/\n{2,}|\n(?=[A-Z0-9])/)
    .map((s) => s.trim())
    .filter(Boolean);

  const buf = await buildDocx({
    title: judul,
    meta: [`Disusun oleh ${user.nama}`, new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })],
    sections: [{ heading: '', paragraphs: bagian }],
    font: 'Times New Roman',
    size: 24,
    spacing: 360,
  });

  const nama = judul.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'dokumen';
  return new NextResponse(buf, {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'Content-Disposition': `attachment; filename="${nama}.docx"`,
    },
  });
}