/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        winx: {
          bg: '#0a0118',
          'bg-card': '#141024',
          'bg-episode': '#2a1548',
          'bg-episode-head': '#5b2da8',
          purple: '#6B21A8',
          'purple-light': '#9333EA',
          'purple-dark': '#4C1D95',
          pink: '#EC4899',
          'pink-light': '#F472B6',
          'pink-dark': '#DB2777',
          gold: '#EAB308',
          'gold-light': '#FDE68A',
          coral: '#FB7185',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
      },
      borderRadius: {
        card: '1rem',
        'card-lg': '1.25rem',
      },
      boxShadow: {
        'card-hover': '0 20px 40px -12px rgba(236, 72, 153, 0.35)',
        'glow-pink': '0 0 30px rgba(236, 72, 153, 0.4)',
        'glow-purple': '0 0 40px rgba(147, 51, 234, 0.3)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        sparkle: 'sparkle 2.5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'fade-in': 'fadeIn 0.7s ease-out forwards',
        'slide-up': 'slideUp 0.7s ease-out forwards',
        'fairy-glow': 'fairyGlow 5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0.25', transform: 'scale(0.85)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fairyGlow: {
          '0%, 100%': { filter: 'drop-shadow(0 0 20px rgba(236,72,153,0.5))' },
          '50%': { filter: 'drop-shadow(0 0 35px rgba(168,85,247,0.7))' },
        },
      },
    },
  },
  plugins: [],
};
