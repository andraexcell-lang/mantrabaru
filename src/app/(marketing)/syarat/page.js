import Legal, { legalText } from '@/components/Legal';
export const metadata = { title: 'Syarat & Ketentuan' };
export default function Page() { return <Legal judul="Syarat & Ketentuan" teks={legalText('syarat')} />; }
