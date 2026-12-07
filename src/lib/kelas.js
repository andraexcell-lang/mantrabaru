/* Kelas shadcn/ui versi live — dipakai lintas halaman replika. */
export const BTN = 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 bg-brand-blue text-white hover:bg-brand-blue/90';

export const BTN_BASE = 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0';

/* Tombol outline (secondary) shadcn/ui. */
export const BTN_OUT = `${BTN_BASE} border border-line-kuat bg-card text-brand-dark hover:bg-secondary`;

/* Label form. */
export const LBL = 'text-sm font-semibold text-brand-dark peer-disabled:cursor-not-allowed peer-disabled:opacity-70';

/* Input teks (h-11). */
export const INP = 'flex h-11 w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 text-sm text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50';

/* Select (h-11, ikon chevron di kanan). */
export const SEL = 'h-11 w-full min-w-0 cursor-pointer truncate appearance-none rounded-lg border border-line-kuat bg-card pl-3.5 pr-10 text-sm text-brand-dark transition-[border-color,box-shadow] hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 disabled:cursor-not-allowed disabled:opacity-50';

/* Kartu dasar. */
export const KARTU = 'rounded-card border-kotak border-line bg-card shadow-soft';
