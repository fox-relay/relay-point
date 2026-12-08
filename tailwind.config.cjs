/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Google Sans Flex', 'Google Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        void: 'var(--bg-void)',
        surface: 'var(--bg-surface)',
        card: 'var(--bg-card)',
        border: 'var(--border-color)',
        accent: 'var(--accent-primary)',
        accentSoft: 'var(--accent-soft)',
      },
    },
  },
  plugins: [],
};
