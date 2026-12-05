import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { buildPptx } from '@/lib/docx';

export const dynamic = 'force-dynamic';

const WARNA = {
  'Biru Pro': '2563EB', 'Navy Emas': '0F172A', 'Sempro Pro': '1D4ED8', 'Biru Langit': '0EA5E9',
  Indigo: '4F46E5', 'Ungu Royal': '6D28D9', Magenta: 'DB2777', 'Pink Rose': 'E11D48',
  Merah: 'DC2626', Maroon: '7F1D1D', 'Oranye Hangat': 'EA580C', 'Kuning Emas': 'CA8A04',
  'Coklat Kopi': '78350F', 'Hijau Army': '3F6212', 'Hijau Daun': '16A34A', 'Hijau Emerald': '059669',
  'Teal Modern': '0D9488', Toska: '06B6D4', 'Abu Slate': '475569', 'Hitam Emas': '111827', 'Warna sendiri': '2563EB',
};

export async function GET(req, ctx) {
  const { id } = await ctx.params;
  const db = getDb();
  const ppt = db.pptHistory.find((p) => p.id === id);
  if (!ppt) return NextResponse.json({ error: 'Tidak ditemukan.' }, { status: 404 });
  const proyek = db.proyek.find((p) => p.id === ppt.proyekId);
  const slides = [
    { judul: ppt.judul, poin: [`${ppt.jenis} · ${ppt.bahasa}`, proyek?.kampus || '', 'Mantra Riset'] },
    ...(ppt.struktur || ['Pendahuluan', 'Metode', 'Hasil', 'Kesimpulan']).map((s, i) => ({
      judul: s,
      poin: [
        `Poin utama ${i + 1} — ${proyek?.judul?.slice(0, 70) || 'penelitian'}`,
        'Data dan argumen pendukung',
        'Implikasi bagi praktik',
      ],
    })),
    { judul: 'Terima Kasih', poin: ['Sesi tanya jawab'] },
  ];
  const buf = await buildPptx({ title: ppt.judul, slides, accent: WARNA[ppt.tema] || '2563EB' });
  return new NextResponse(buf, {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'Content-Disposition': `attachment; filename="${ppt.judul.slice(0, 50).replace(/[^a-zA-Z0-9]+/g, '-')}.pptx"`,
    },
  });
}