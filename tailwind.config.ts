import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        obsidian: {
          DEFAULT: '#060608',
          subtle: '#0c0d12',
          card: '#0f1117',
        },
        accent: {
          DEFAULT: '#10b981',
          hover: '#34d399',
          muted: 'rgba(16, 185, 129, 0.12)',
          glow: 'rgba(16, 185, 129, 0.06)',
          border: 'rgba(16, 185, 129, 0.25)',
        },
      },
      boxShadow: {
        'bezel-outer': '0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 50px -10px rgba(0, 0, 0, 0.7)',
        'bezel-inner': 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.14), 0 10px 30px -5px rgba(0, 0, 0, 0.5)',
        'glow-emerald': '0 0 40px -5px rgba(16, 185, 129, 0.25)',
        'glass-card': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.08), 0 24px 48px -12px rgba(0, 0, 0, 0.6)',
      },
      animation: {
        'float-a': 'floatA 6s ease-in-out infinite',
        'float-b': 'floatB 7.5s ease-in-out 1.2s infinite',
        'float-c': 'floatC 6.8s ease-in-out 0.6s infinite',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'dash': 'dash 3s linear infinite',
        'blink': 'blink 1s step-end infinite',
        'shimmer': 'shimmer 2.4s linear infinite',
        'border-beam': 'borderBeam 6s linear infinite',
        'radar-sweep': 'radarSweep 4s linear infinite',
        'laser-flow': 'laserFlow 3s ease-in-out infinite',
      },
      keyframes: {
        floatA: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        floatB: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        floatC: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.4', transform: 'scale(0.85)' },
        },
        dash: {
          'to': { strokeDashoffset: '-24' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        borderBeam: {
          '0%': { 'offset-distance': '0%' },
          '100%': { 'offset-distance': '100%' },
        },
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        laserFlow: {
          '0%, 100%': { opacity: '0.3', transform: 'scaleX(0.8)' },
          '50%': { opacity: '1', transform: 'scaleX(1.05)' },
        },
      },
      transitionTimingFunction: {
        'spring-smooth': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'spring-tactile': 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
    },
  },
  plugins: [],
}

export default config
