/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,mdx}'],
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
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Segoe UI', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Times New Roman"', 'Georgia', 'serif'],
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
      },
      animation: { 'fade-up': 'fade-up .45s ease both', pulse2: 'pulse2 1.6s ease-in-out infinite' },
    },
  },
  plugins: [],
};