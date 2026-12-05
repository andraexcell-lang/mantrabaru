import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { buildPdf } from '@/lib/pdf';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  const id = new URL(req.url).searchParams.get('id') || 'ebook-1';
  const db = getDb();
  const ebook = (db.ebookKatalog || []).find((e) => e.id === id) || { judul: 'Ebook Mantra Riset', bab: 12, halaman: 180 };
  const baris = [
    `Ebook: ${ebook.judul}`,
    `Jumlah bab: ${ebook.bab || 12} · Halaman: ${ebook.halaman || 180}`,
    '',
    'Daftar Isi',
    '1. Pendahuluan dan Orientasi',
    '2. Menemukan Celah Penelitian',
    '3. Menyusun Kerangka Teori',
    '4. Metode dan Instrumen',
    '5. Analisis Data',
    '6. Menulis Hasil dan Pembahasan',
    '7. Etika Akademik dan Sitasi',
    '8. Publikasi dan Sidang',
  ];
  const pdf = buildPdf({ judul: ebook.judul, baris, footer: 'Mantra Riset — Pembelajaran (versi unduhan)' });
  return new NextResponse(pdf, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${String(ebook.judul).replace(/[^a-zA-Z0-9]+/g, '-')}.pdf"`,
    },
  });
}