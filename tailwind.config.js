/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        teal: {
          deep: '#123B3A',
          dark: '#1B4F4D',
          mid: '#2B6663',
          muted: '#44605E',
          tint: '#CFE3E0',
          soft: '#EAF3F1',
        },
        cream: '#FBF7F0',
        card: '#FFFDF9',
        sand: '#E3D6C0',
        orange: {
          accent: '#E8743B',
          light: '#F4A27A',
          dark: '#B4501F',
        },
        amber: {
          brand: '#F2C14E',
        },
        risk: {
          green: '#1B7A58',
          greenBg: '#E6F4EE',
          yellow: '#F2C14E',
          yellowText: '#6B4A00',
          yellowBg: '#FEF7E0',
          red: '#C82828',
          redBg: '#FDECEC',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 10px rgba(18, 59, 58, 0.05)',
        soft: '0 6px 20px rgba(18, 59, 58, 0.08)',
      },
      keyframes: {
        pulseAlert: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.06)', opacity: '0.82' },
        },
      },
      animation: {
        'pulse-alert': 'pulseAlert 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
