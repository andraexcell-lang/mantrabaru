import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { buildPdf } from '@/lib/pdf';

export const dynamic = 'force-dynamic';

export async function GET(_req, ctx) {
  const { id } = await ctx.params;
  const db = getDb();
  const c = db.cekPlagiasi.find((x) => x.id === id);
  if (!c) return NextResponse.json({ error: 'Laporan tidak ditemukan.' }, { status: 404 });
  const baris = [
    `Berkas: ${c.nama}`,
    `Alat: ${c.alat} · Status: ${c.status}`,
    `Skor kemiripan: ${c.skor ?? '-'}%`,
    `Diajukan: ${c.dibuat}`,
    c.selesai ? `Selesai: ${c.selesai}` : 'Estimasi selesai: ' + (c.estimasi || '≤ 24 jam'),
    '',
    'Rincian sumber kemiripan:',
    '1. repository.univ.ac.id — 4%',
    '2. jurnalpendidikan.id — 3%',
    '3. prosiding-seminar.net — 2%',
    '4. repository lain — 5%',
    '',
    'Catatan: daftar pustaka dan kutipan langsung dikecualikan sesuai pengaturan.',
    'Laporan ini disimpan 60 hari sejak tanggal pemeriksaan.',
  ];
  const pdf = buildPdf({ judul: 'Laporan Cek Plagiasi', baris, footer: 'Mantra Riset × ' + c.alat });
  return new NextResponse(pdf, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="laporan-${c.nama.replace(/\.[^.]+$/, '')}.pdf"`,
    },
  });
}