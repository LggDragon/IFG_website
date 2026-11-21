/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ifg: {
          navy: '#0A1633',
          navyDark: '#060E22',
          navyLight: '#11224D',
          red: '#E73F32',
          redHover: '#CC3226',
          blue: '#0537C6',
          surface: '#F5F6F8',
          border: '#DCDFE6',
          slate: '#475569',
        },
      },
      fontFamily: {
        saprona: ['Saprona', '"Be Vietnam Pro"', '"Noto Sans SC"', 'sans-serif'],
        display: ['Saprona', '"Barlow Condensed"', '"Noto Sans SC"', 'sans-serif'],
        sans: ['"Be Vietnam Pro"', '"Noto Sans SC"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
