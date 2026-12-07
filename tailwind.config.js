/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,mdx}', './public/rekaman/**/*.html'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#2563EB',
          dark: '#0F172A',
          light: '#EFF6FF',
          gold: '#C9A227',
        },
        surface: 'rgb(var(--surface) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        secondary: 'rgb(var(--secondary) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        'muted-fg': 'rgb(var(--muted-fg) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        'line-kuat': 'rgb(var(--line-kuat) / <alpha-value>)',
        danger: 'rgb(var(--danger) / <alpha-value>)',
        success: 'rgb(var(--success) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        ai: 'rgb(var(--ai) / <alpha-value>)',
        sel: 'rgb(var(--sel) / <alpha-value>)',
        'sel-fg': 'rgb(var(--sel-fg) / <alpha-value>)',
        rail: 'rgb(var(--rail) / <alpha-value>)',
        ring: 'rgb(var(--ring) / <alpha-value>)',
      },
      // PERSIS LIVE (mantrariset.com):
      //   .font-sans    { font-family: var(--font-jakarta), system-ui, sans-serif }
      //   .font-heading { font-weight: 700 }            (tanpa font-family — warisan Inter)
      //   .font-serif   { font-family: Times New Roman, Times, Liberation Serif, Tinos, serif }
      // Variabel --font-jakarta diisi kelas .__variable_3ccf5d (lihat src/app/live-font.css),
      // nilainya "Inter","Inter Fallback" — jadi heading juga Inter, bukan Plus Jakarta Sans.
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        serif: ['Times New Roman', 'Times', 'Liberation Serif', 'Tinos', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace'],
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '4px',
        md: '6px',
        lg: '8px',
        xl: '12px',
        '2xl': '16px',
        '3xl': '24px',
        card: '20px',
        chip: '8px',
      },
      minHeight: { dvh: '100dvh' },
      boxShadow: {
        soft: '0 1px 2px rgba(15,23,42,.04), 0 8px 24px -12px rgba(15,23,42,.18)',
        lift: '0 18px 40px -22px rgba(37,99,235,.45)',
      },
      keyframes: {
        'fade-up': { '0%': { opacity: 0, transform: 'translateY(8px)' }, '100%': { opacity: 1, transform: 'none' } },
        pulse2: { '0%,100%': { opacity: 1 }, '50%': { opacity: .4 } },
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
      },
      animation: {
        'fade-up': 'fade-up .45s ease both',
        pulse2: 'pulse2 1.6s ease-in-out infinite',
        'accordion-down': 'accordion-down .2s ease-out',
        'accordion-up': 'accordion-up .2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};