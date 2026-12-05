import Legal, { legalText } from '@/components/Legal';
export const metadata = { title: 'Kebijakan Refund' };
export default function Page() { return <Legal judul="Kebijakan Refund" teks={legalText('refund')} />; }
