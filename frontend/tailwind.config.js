/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: { sans: ["'Plus Jakarta Sans'", 'Inter', 'sans-serif'] },
      colors: {
        primary:   { DEFAULT: '#f59e0b', dark: '#d97706', foreground: '#0d0020' },
        secondary: { DEFAULT: '#7c3aed', foreground: '#ffffff' },
        accent:    { DEFAULT: '#6366f1', foreground: '#ffffff' },
        dark: {
          bg:      '#0d0020',
          card:    '#120030',
          border:  'rgba(255,255,255,0.08)',
          muted:   'rgba(255,255,255,0.5)',
        }
      },
      animation: {
        'gradient': 'gradient 15s ease infinite',
        'float':    'float 6s ease-in-out infinite',
        'float-d':  'float 6s ease-in-out 2s infinite',
        'float-f':  'float 4s ease-in-out 1s infinite',
      },
      keyframes: {
        gradient: { '0%,100%':{ backgroundPosition:'0% 50%' }, '50%':{ backgroundPosition:'100% 50%' } },
        float: { '0%,100%':{ transform:'translateY(0) rotate(0deg)' }, '50%':{ transform:'translateY(-20px) rotate(2deg)' } },
      }
    },
  },
  plugins: [],
}
