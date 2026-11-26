/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./src/**/*.js"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        pixel: ['"Silkscreen"', 'monospace'],
        mono: ['"Space Mono"', 'monospace'],
        hand: ['"Caveat"', 'cursive'],
      },
      colors: {
        matBlue: '#1c4d8c',
        matDeep: '#133766',
        manila: '#cfa77b',
        manilaDark: '#b68c5e',
        paper: '#faf9f5',
        clipPink: '#ec4899',
        clipPurple: '#8b5cf6',
      },
      boxShadow: {
        'desk': '0 16px 32px -6px rgba(7, 20, 42, 0.48), 0 4px 10px -2px rgba(7, 20, 42, 0.25)',
        'desk-hover': '0 26px 48px -8px rgba(7, 20, 42, 0.58), 0 10px 20px -4px rgba(7, 20, 42, 0.32)',
        'sticker': '2px 5px 12px rgba(0, 0, 0, 0.32)',
      }
    }
  },
  plugins: []
}