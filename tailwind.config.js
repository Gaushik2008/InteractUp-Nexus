/** Shared design tokens — owned by Lead. Do not redefine elsewhere. */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#070b1a', 900: '#0b1226', 800: '#111a35', 700: '#1b2750' },
        brand: { 400: '#7c9bff', 500: '#5b7cff', 600: '#4361f0' },
        accent: { 400: '#ffb86b', 500: '#ff9d3d' },
        mint: { 400: '#4fe3c1' },
        paper: '#f6f7fb'
      },
      fontFamily: { display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'], sans: ['Inter', 'system-ui', 'sans-serif'] },
      boxShadow: { glow: '0 10px 40px -10px rgba(91,124,255,.5)' },
      maxWidth: { page: '72rem' }
    }
  },
  plugins: []
}
