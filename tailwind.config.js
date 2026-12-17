/** Shared design tokens — owned by Lead. Do not redefine elsewhere.
 *  Identity: "The Running Order" — printed event programme. Warm black, bone paper,
 *  signal red-orange, highlighter yellow-green. Hard edges, hard shadows, no glow. */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#0e0d0b', 900: '#161411', 800: '#201d19', 700: '#2e2a24' },
        brand: { 400: '#ff7a52', 500: '#ff4b1f', 600: '#e8390f' },
        accent: { 400: '#e6ff3d', 500: '#d2ea1f' },
        mint: { 400: '#e6ff3d' },
        paper: '#f1ebdd',
        slate: { 100: '#f4eedf', 200: '#e9e1d0', 300: '#cfc6b3', 400: '#a8a08e', 500: '#8a8372', 600: '#5e584c' }
      },
      fontFamily: {
        display: ['Archivo', '"Arial Narrow"', 'Impact', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace']
      },
      boxShadow: { glow: '5px 5px 0 0 #ff4b1f', hard: '6px 6px 0 0 #ff4b1f', 'hard-paper': '5px 5px 0 0 #f1ebdd' },
      maxWidth: { page: '76rem' }
    }
  },
  plugins: []
}
