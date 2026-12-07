import { bacaRekamanHalaman } from '@/lib/rekaman';

export const metadata = { title: 'Panduan Penggunaan' };
export const dynamic = 'force-dynamic';

// /panduan di live memakai chrome pemasaran penuh (SiteNav + <main class="flex-1"> +
// SiteFooter), jadi cukup isi <main> yang direkam dan disisipkan di sini.
export default function Page() {
  return <div dangerouslySetInnerHTML={{ __html: bacaRekamanHalaman('panduan') }} />;
}