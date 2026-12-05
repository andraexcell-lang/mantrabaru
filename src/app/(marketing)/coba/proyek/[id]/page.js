import { notFound } from 'next/navigation';
import { getDb } from '@/lib/db.js';
import CobaHasil from '@/components/CobaHasil';

export const metadata = { title: 'Hasil Coba — Mantra Riset' };
export const dynamic = 'force-dynamic';

export default async function CobaProyek({ params }) {
  const { id } = await params;
  const db = getDb();
  const sesi = (db.cobaSesi || []).find((s) => s.id === id);
  if (!sesi) notFound();
  return (
    <CobaHasil
      proyek={JSON.parse(JSON.stringify(sesi.proyek))}
      daftarPustaka={sesi.daftarPustaka || []}
    />
  );
}
