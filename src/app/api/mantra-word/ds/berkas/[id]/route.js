import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { buildDocxNaskah } from '@/lib/docx-naskah';
import { bacaBerkasEdit, berkasSah } from '@/lib/ooffice';

export const dynamic = 'force-dynamic';

// Berkas .docx untuk ONLYOFFICE Document Server.
// Dipanggil Document Server (bukan peramban), jadi keamanan bersandar pada tanda
// tangan HMAC + masa berlaku: /api/mantra-word/ds/berkas/<docId>?v=&exp=&sig=
// Meniru https://mantrariset.com/api/mantra-word/ds/berkas/<id>?v=&exp=&sig=
export async function GET(req, ctx) {
  const { id } = await ctx.params;
  const url = new URL(req.url);
  const versi = Number(url.searchParams.get('v') || 1) || 1;
  const exp = url.searchParams.get('exp');
  const sig = url.searchParams.get('sig') || '';

  if (!berkasSah(id, versi, exp, sig)) {
    return NextResponse.json({ error: 'Tanda tangan berkas tidak sah.' }, { status: 403 });
  }

  // Salinan hasil suntingan ONLYOFFICE lebih dulu (versi tersimpan), baru naskah
  // hasil mesin DOCX dari isi Studio.
  let buf = bacaBerkasEdit(id, versi);
  if (!buf) {
    const db = getDb();
    const p = db.proyek.find((x) => x.id === id);
    if (!p) return NextResponse.json({ error: 'Proyek tidak ditemukan.' }, { status: 404 });
    const r = await buildDocxNaskah(p, { versi });
    buf = Buffer.isBuffer(r.buf) ? r.buf : Buffer.from(r.buf);
  }

  return new NextResponse(buf, {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'Content-Disposition': 'inline; filename="naskah.docx"',
      'Content-Length': String(buf.length),
      'Cache-Control': 'no-store',
    },
  });
}
