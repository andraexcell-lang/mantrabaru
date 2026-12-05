import Legal, { legalText } from '@/components/Legal';
export const metadata = { title: 'Kebijakan Privasi' };
export default function Page() { return <Legal judul="Kebijakan Privasi" teks={legalText('privasi')} />; }
