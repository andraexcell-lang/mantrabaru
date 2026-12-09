import { NextResponse } from 'next/server';
import { callbackSah, simpanHasilSunting } from '@/lib/ooffice';

export const dynamic = 'force-dynamic';

// Callback simpan ONLYOFFICE Document Server.
// status 2 = dokumen siap disimpan lalu ditutup, 6 = força-save (forcesave:true).
// Contoh di live: POST /api/mantra-word/ds/callback/<id>?sig=<sig>
export async function POST(req, ctx) {
  const { id } = await ctx.params;
  const url = new URL(req.url);
  const exp = url.searchParams.get('exp');
  const sig = url.searchParams.get('sig') || '';

  if (!callbackSah(id, exp, sig)) {
    return NextResponse.json({ error: 1 }, { status: 403 });
  }

  let body = {};
  try {
    body = await req.json();
  } catch {
    body = {};
  }

  const status = Number(body?.status || 0);
  const sumber = body?.url;

  // 2 = ditutup & simpan, 6 = forcesave. Keduanya menghasilkan berkas baru.
  if ((status === 2 || status === 6) && sumber) {
    try {
      const r = await fetch(sumber, { cache: 'no-store' });
      if (r.ok) {
        const buf = Buffer.from(await r.arrayBuffer());
        if (buf.length > 0) simpanHasilSunting(id, buf);
      }
    } catch {
      // Dokument Server akan mencoba lagi; balas sukses hanya bila benar tersimpan.
    }
  }

  // Document Server wajib menerima {"error":0} agar tahu penyimpanan berhasil.
  return NextResponse.json({ error: 0 });
}
