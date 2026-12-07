// Live mengarahkan /wa-admin ke WhatsApp admin (bukan halaman HTML):
// https://mantrariset.com/wa-admin -> 302 https://wa.me/6282338049553
export const dynamic = 'force-dynamic';

export function GET() {
  return Response.redirect('https://wa.me/6282338049553', 302);
}
