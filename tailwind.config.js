/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'vc-bg': '#F7F3EE',
        'vc-surface': '#EEEAE4',
        'vc-ink': '#1C1916',
        'vc-ink-soft': '#5C5650',
        'vc-verde': '#3D6B52',
        'vc-verde-light': '#A8C5B0',
        'vc-ocre': '#B8722A',
        'vc-ocre-light': '#E8C49A',
        'vc-cielo': '#C8D8E8',
        'vc-border': '#D8D0C8',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['"Cabinet Grotesk"', 'sans-serif'],
      },
      fontSize: {
        display: ['clamp(5rem, 9vw, 11rem)', { lineHeight: '1.0', letterSpacing: '-0.02em' }],
        hero: ['clamp(3rem, 6vw, 7.5rem)', { lineHeight: '1.05', letterSpacing: '-0.015em' }],
        h2: ['clamp(2.2rem, 4vw, 4.5rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        h3: ['clamp(1.5rem, 2.2vw, 2.2rem)', { lineHeight: '1.25' }],
      },
      spacing: {
        section: '140px',
        'section-sm': '80px',
      },
      boxShadow: {
        editorial: '0 24px 80px rgba(28, 25, 22, 0.08)',
        float: '0 20px 45px rgba(28, 25, 22, 0.18)',
      },
      backgroundImage: {
        paper: 'radial-gradient(circle at top left, rgba(255,255,255,0.6), transparent 40%), linear-gradient(135deg, rgba(184,114,42,0.08), rgba(61,107,82,0.05))',
      },
    },
  },
  plugins: [],
}
