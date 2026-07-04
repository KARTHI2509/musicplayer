/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        outfit: ['"Outfit"', 'sans-serif'],
      },
      colors: {
        brand: {
          purple: '#8B5CF6',
          blue: '#3B82F6',
          neonPurple: '#A78BFA',
          neonBlue: '#60A5FA',
          dark: '#050508',
          darkGray: '#0d0d15',
          glass: 'rgba(10, 10, 18, 0.45)',
          glassBorder: 'rgba(255, 255, 255, 0.08)',
        }
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'float-note': 'float-note 4s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': {
            transform: 'scale(1)',
            boxShadow: '0 0 0px rgba(139, 92, 246, 0)',
          },
          '50%': {
            transform: 'scale(1.02)',
            boxShadow: '0 0 25px rgba(139, 92, 246, 0.4), 0 0 50px rgba(59, 130, 246, 0.2)',
          },
        },
        'gradient-shift': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        'float-note': {
          '0%': { transform: 'translateY(10px) rotate(0deg) scale(0.8)', opacity: '0' },
          '50%': { opacity: '0.8' },
          '100%': { transform: 'translateY(-100px) rotate(360deg) scale(1.1)', opacity: '0' },
        }
      },
      backgroundImage: {
        'noise-pattern': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.02'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'neon-purple': '0 0 20px rgba(167, 139, 250, 0.25)',
        'neon-blue': '0 0 20px rgba(96, 165, 250, 0.25)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
}
