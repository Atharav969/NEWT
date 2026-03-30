import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'white-warm':  '#F9F7F5',
        'white-cool':  '#F4F4F6',
        'grey': {
          100: '#EBEBEB',
          200: '#D8D8D8',
          300: '#BABABA',
          400: '#959595',
          500: '#707070',
          600: '#4A4A4A',
          700: '#2E2E2E',
          800: '#1A1A1A',
          900: '#0D0D0D',
        },
        'robot-blue':  '#4A90E2',   
        'robot-amber': '#E8A020',   
        'robot-green': '#2ECC71',   
      },
      fontFamily: {
        serif:   ['var(--font-editorial)', 'var(--font-playfair)', 'serif'],
        sans:    ['var(--font-geist)', 'var(--font-inter)', 'sans-serif'],
        mono:    ['var(--font-geist-mono)', 'monospace'],
      },
      fontSize: {
        'display': ['clamp(72px, 11vw, 160px)', { lineHeight: '0.92', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(48px, 7vw, 96px)', { lineHeight: '1.0' }],
        'display-md': ['clamp(32px, 4vw, 56px)', { lineHeight: '1.1' }],
      },
      keyframes: {
        inkFall:   { 'from': { top: '8vh' }, 'to': { top: '50vh' } },
        inkExpand: { '0%': { width: '0px', height: '0px' }, '100%': { width: '220vmax', height: '220vmax', opacity: '1' } },
        dotBounce: { '0%,100%': { top: '0%' }, '50%': { top: '100%' } },
        float:     { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-10px)' } },
        revealRobot: { 'to': { maskImage: 'radial-gradient(circle at center, black 60%, transparent 100%)' } },
        fadeIn: { 'from': { opacity: '0' }, 'to': { opacity: '1' } }
      },
      animation: {
        'ink-fall':   'inkFall 0.4s cubic-bezier(0.55,0,1,0.45) forwards',
        'ink-expand': 'inkExpand 0.5s cubic-bezier(0.16,1,0.3,1) forwards',
        'dot-bounce': 'dotBounce 1.6s ease-in-out infinite',
        'float':      'float 4s ease-in-out infinite',
        'reveal-robot': 'revealRobot 1.2s 0.9s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        'fade-in':    'fadeIn 1s ease-out forwards'
      }
    }
  }
}
export default config
