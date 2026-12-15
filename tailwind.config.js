/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        carbon: '#0A0A0A',
        graphite: '#131313',
        smoke: '#1C1C1C',
        ivory: '#F6F6F3',
        paper: '#F2F2EE',
        ink: '#0A0A0A',
        ash: '#9A9A95',
        // 301 yellow. Used for actions and key numbers only, so the eye lands on the next step.
        signal: { DEFAULT: '#FFD000', light: '#FFE04A', deep: '#C9A400' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Arial Black', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { eyebrow: '0.18em' },
      maxWidth: { shell: '1440px' },
      transitionTimingFunction: { lux: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
}
