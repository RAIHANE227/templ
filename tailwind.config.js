/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js}"],
  theme: {
    container: {
      center: true,
      padding: '1rem',
  },
  screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
  },
  fontFamily: {
     manrope: ['Manrope', 'sans-serif'],
  },
  colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#ffffff',
      black: '#010717',
      primary: '#006e9f',
      gray: {
        lighter: '#FAF7F3',
        light: '#323232', 
        dark: '#010717',    
        txt: '#4c4d56',
        line: '#E5E5E5',
      },
  },
    extend: {},
  },
  plugins: [],
}

