/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
      },
      colors: {
        arcade: {
          black: '#000000',
          panel: '#16161a',
          glass: '#1c1c22',
          orange: '#F7931A',
          blue: '#00E5FF',
          red: '#ff3131',
          dim: '#3a3a44',
          muted: '#6b6b76',
        },
      },
    },
  },
  plugins: [],
};
