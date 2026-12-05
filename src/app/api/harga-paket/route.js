import { NextResponse } from 'next/server';
import { PAKET } from '@/lib/seed/paket';

export const dynamic = 'force-dynamic';

export async function GET() {
  const paket = {};
  Object.values(PAKET).forEach((p) => {
    paket[p.id] = {
      nama: p.nama, durasi: p.durasi, harga: p.harga, hargaCoret: p.hargaCoret,
      kredit: p.kredit, bonus: p.bonus, tier: p.tier, akun: p.akun || 1,
      stok: 20, deadline: null, slot: null, fitur: p.fitur,
    };
  });
  return NextResponse.json({ kanal: null, paket });
}