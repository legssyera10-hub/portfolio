/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    // Les utilitaires Tailwind consomment les tokens de src/styles/tokens.css.
    // Aucune valeur brute ne doit etre ecrite dans les composants.
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#ffffff', // absolu, reserve aux fonds de logos fournis en couleur
      bg: 'var(--color-bg)',
      surface: {
        DEFAULT: 'var(--color-surface)',
        raised: 'var(--color-surface-raised)',
      },
      border: {
        DEFAULT: 'var(--color-border)',
        strong: 'var(--color-border-strong)',
      },
      text: {
        DEFAULT: 'var(--color-text)',
        secondary: 'var(--color-text-secondary)',
        tertiary: 'var(--color-text-tertiary)',
      },
      accent: {
        DEFAULT: 'var(--color-accent)',
        hover: 'var(--color-accent-hover)',
        contrast: 'var(--color-accent-contrast)',
        wash: 'var(--color-accent-wash)',
      },
      signal: 'var(--color-signal)',
      success: 'var(--color-success)',
      warning: 'var(--color-warning)',
      danger: 'var(--color-danger)',
    },
    fontFamily: {
      display: 'var(--font-display)',
      sans: 'var(--font-sans)',
      mono: 'var(--font-mono)',
    },
    fontSize: {
      '2xs': ['var(--fs-2xs)', { lineHeight: 'var(--lh-normal)' }],
      xs: ['var(--fs-xs)', { lineHeight: 'var(--lh-normal)' }],
      sm: ['var(--fs-sm)', { lineHeight: 'var(--lh-normal)' }],
      base: ['var(--fs-base)', { lineHeight: 'var(--lh-relaxed)' }],
      md: ['var(--fs-md)', { lineHeight: 'var(--lh-relaxed)' }],
      lg: ['var(--fs-lg)', { lineHeight: 'var(--lh-snug)' }],
      xl: ['var(--fs-xl)', { lineHeight: 'var(--lh-snug)' }],
      '2xl': ['var(--fs-2xl)', { lineHeight: 'var(--lh-snug)' }],
      '3xl': ['var(--fs-3xl)', { lineHeight: 'var(--lh-tight)' }],
      '4xl': ['var(--fs-4xl)', { lineHeight: 'var(--lh-tight)' }],
      '5xl': ['var(--fs-5xl)', { lineHeight: 'var(--lh-tight)' }],
    },
    spacing: {
      0: '0px',
      px: '1px',
      1: 'var(--space-1)',
      2: 'var(--space-2)',
      3: 'var(--space-3)',
      4: 'var(--space-4)',
      5: 'var(--space-5)',
      6: 'var(--space-6)',
      7: 'var(--space-7)',
      8: 'var(--space-8)',
      9: 'var(--space-9)',
      10: 'var(--space-10)',
      11: 'var(--space-11)',
      gutter: 'var(--gutter)',
      'section-y': 'var(--section-y)',
      'section-y-lg': 'var(--section-y-lg)',
      'header-h': 'var(--header-h)',
    },
    borderRadius: {
      none: '0',
      xs: 'var(--radius-xs)',
      sm: 'var(--radius-sm)',
      md: 'var(--radius-md)',
      full: 'var(--radius-full)',
    },
    boxShadow: {
      none: 'var(--shadow-none)',
      card: 'var(--shadow-card)',
      overlay: 'var(--shadow-overlay)',
    },
    letterSpacing: {
      display: 'var(--tracking-display)',
      title: 'var(--tracking-title)',
      normal: 'var(--tracking-normal)',
      label: 'var(--tracking-label)',
    },
    lineHeight: {
      tight: 'var(--lh-tight)',
      snug: 'var(--lh-snug)',
      normal: 'var(--lh-normal)',
      relaxed: 'var(--lh-relaxed)',
    },
    transitionDuration: {
      fast: 'var(--dur-fast)',
      base: 'var(--dur-base)',
      slow: 'var(--dur-slow)',
    },
    transitionTimingFunction: {
      out: 'var(--ease-out)',
      entrance: 'var(--ease-entrance)',
    },
    extend: {
      maxWidth: {
        container: 'var(--container)',
        text: 'var(--container-text)',
        measure: 'var(--measure)',
      },
      borderWidth: { 1: '1px' },
      screens: { xs: '480px' },
    },
  },
  plugins: [],
}
