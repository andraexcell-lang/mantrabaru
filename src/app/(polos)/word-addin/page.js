import { bacaRekamanHalaman } from '@/lib/rekaman';
import WordAddinAksi from '@/components/WordAddinAksi';

export const metadata = { title: 'Mantra Riset untuk Word' };
export const dynamic = 'force-dynamic';

// Panel task pane Word (tanpa chrome situs) direkam dari live apa adanya.
export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: bacaRekamanHalaman('word-addin') }} />
      <WordAddinAksi />
    </>
  );
}