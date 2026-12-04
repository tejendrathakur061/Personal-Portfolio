/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Theme tokens live as CSS channels in src/index.css so both themes
      // share one set of utility classes and opacity modifiers keep working.
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        text: 'rgb(var(--text) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        border: 'rgb(var(--border) / <alpha-value>)',
        // Solid fill for primary buttons: 5.1:1 against white text in both themes.
        brand: '#2563EB',
        'brand-strong': '#1D4ED8',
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
      },
      maxWidth: {
        content: '1200px',
      },
      boxShadow: {
        glow: '0 18px 45px -18px rgba(37, 99, 235, 0.65)',
        lift: '0 30px 70px -40px rgba(2, 6, 23, 0.9)',
        card: '0 20px 50px -35px rgba(2, 6, 23, 0.85)',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
