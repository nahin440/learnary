/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{js,ts,jsx,tsx}','./components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0ea5e9',
          50:'#e0f5ff',100:'#bae6fd',200:'#7dd3fc',300:'#38bdf8',
          400:'#0ea5e9',500:'#0284c7',600:'#0369a1',700:'#075985',
        },
        'brand-2': '#38bdf8',
        dark: {
          900:'#04090f', 800:'#070e1a', 700:'#0d1829',
          600:'#111e30', 500:'#162035', 400:'#1e2e42',
          300:'#2a3f57', 200:'#3b5470',
        },
        light: {
          50:'#f0f9ff', 100:'#e0f2fe', 200:'#bae6fd',
          300:'#7dd3fc', 400:'#38bdf8',
        },
      },
      fontFamily: {
        display: ['"Fredoka One"','cursive'],
        sans: ['"DM Sans"','system-ui','sans-serif'],
      },
      animation: {
        'float':       'float 6s ease-in-out infinite',
        'float-r':     'float 7s ease-in-out infinite reverse',
        'float-slow':  'float 11s ease-in-out infinite',
        'glow-pulse':  'glowpulse 3s ease-in-out infinite',
        'shimmer':     'shimmer 1.8s linear infinite',
        'gradient-x':  'gradientX 5s ease infinite',
        'ticker':      'ticker 28s linear infinite',
        'spin-slow':   'spin 18s linear infinite',
        'bounce-soft': 'bounceSoft 2s ease-in-out infinite',
        'pop-in':      'popIn 0.4s cubic-bezier(.36,.07,.19,.97) forwards',
      },
      keyframes: {
        float:       { '0%,100%':{transform:'translateY(0)'},'50%':{transform:'translateY(-18px)'} },
        glowpulse:   { '0%,100%':{boxShadow:'0 0 8px rgba(14,165,233,.4)'},'50%':{boxShadow:'0 0 40px rgba(14,165,233,.8),0 0 70px rgba(14,165,233,.25)'} },
        shimmer:     { '0%':{backgroundPosition:'-200% 0'},'100%':{backgroundPosition:'200% 0'} },
        gradientX:   { '0%,100%':{backgroundPosition:'0% 50%'},'50%':{backgroundPosition:'100% 50%'} },
        ticker:      { '0%':{transform:'translateX(0)'},'100%':{transform:'translateX(-50%)'} },
        bounceSoft:  { '0%,100%':{transform:'translateY(-4px)'},'50%':{transform:'translateY(4px)'} },
        popIn:       { '0%':{transform:'scale(0.8)',opacity:'0'},'60%':{transform:'scale(1.06)'},'100%':{transform:'scale(1)',opacity:'1'} },
      },
      boxShadow: {
        'sky-sm':  '0 2px 12px rgba(14,165,233,.25)',
        'sky-md':  '0 4px 24px rgba(14,165,233,.35)',
        'sky-lg':  '0 8px 48px rgba(14,165,233,.45)',
        'sky-xl':  '0 0 80px rgba(14,165,233,.3)',
        'card':    '0 4px 24px rgba(0,0,0,.15)',
        'card-dk': '0 4px 32px rgba(0,0,0,.5)',
        'btn':     '0 4px 0 #075985',
        'btn-h':   '0 6px 0 #075985',
      },
    },
  },
  plugins: [],
}
