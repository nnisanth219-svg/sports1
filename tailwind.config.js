/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void: '#0D1117',
        teal: '#14B8A6',
        'teal-glow': '#2DD4BF',
        mist: '#F0F6FC',
        slate: '#1E40AF',
        'slate-deep': '#1E3A8A',
        surface: '#161B22',
        'surface-2': '#21262D',
        'surface-3': '#30363D',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'teal-radial': 'radial-gradient(ellipse at center, rgba(20,184,166,0.12) 0%, transparent 70%)',
        'slate-radial': 'radial-gradient(ellipse at center, rgba(30,64,175,0.25) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
};