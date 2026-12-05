import { LEGAL } from '@/lib/seed/konten.js';

export default function Legal({ judul, teks, diperbarui = '1 Desember 2026' }) {
  return (
    <div className="container-x max-w-3xl py-12">
      <h1 className="h-title text-3xl">{judul}</h1>
      <p className="muted mt-2 text-sm">Terakhir diperbarui: {diperbarui}</p>
      <div className="mt-8 whitespace-pre-line text-[15px] leading-8 text-slate-700 dark:text-slate-300">{teks}</div>
    </div>
  );
}

export function legalText(kunci) { return LEGAL[kunci]; }
