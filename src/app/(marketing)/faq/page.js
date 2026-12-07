import FaqAkordeon from '@/components/FaqAkordeon';
import { FAQ_LIVE } from '@/lib/seed/faq-live.js';

export const metadata = { title: 'FAQ' };

export default function Page() {
  return (
    <section className="py-20">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-3xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-brand-blue/10 text-brand-blue">FAQ</span>
          <h1 className="mt-4 text-4xl font-heading text-brand-dark md:text-5xl">Pertanyaan yang sering diajukan</h1>
        </div>
        <FaqAkordeon items={FAQ_LIVE} />
      </div>
    </section>
  );
}
