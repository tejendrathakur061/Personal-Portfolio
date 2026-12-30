/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Design tokens live as CSS channels in src/index.css so opacity
      // modifiers keep working (border-accent/40, bg-surface/60, ...).
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        text: 'rgb(var(--text) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        border: 'rgb(var(--border) / <alpha-value>)',
        brand: 'rgb(var(--ink) / <alpha-value>)',
        'brand-strong': '#2B2520',
        cream: 'rgb(var(--cream) / <alpha-value>)',
        'accent-strong': '#9A3412',
      },
      fontFamily: {
        sans: [
          'Plus Jakarta Sans Variable',
          'Plus Jakarta Sans',
          'Inter',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'sans-serif',
        ],
        display: ['Instrument Serif', 'Georgia', 'Times New Roman', 'serif'],
        editorial: ['Fraunces Variable', 'Fraunces', 'Georgia', 'Times New Roman', 'serif'],
      },
      maxWidth: {
        content: '1200px',
      },
      boxShadow: {
        lift: '0 28px 60px -30px rgba(20, 17, 15, 0.35)',
        card: '0 18px 40px -28px rgba(20, 17, 15, 0.28)',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
