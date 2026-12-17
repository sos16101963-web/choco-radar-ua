/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        champagne: '#FDF8F1',
        surface: '#FFFFFF',
        bordercrisp: '#EAE1D5',
        chocolate: '#1E120D',
        caramel: '#B87A28',
        caramelhover: '#9A631D',
        goldlight: '#E6BE7A',
        goldsoft: '#FDF3E3',
        goldtext: '#8C5A16',
        cocoa: '#574D46',
        cacao: {
          950: '#0F0907',
          900: '#1A100C',
          800: '#2A1A14',
          700: '#3D261D',
          600: '#59382B',
        },
        gold: {
          DEFAULT: '#D9A24A',
          300: '#F5D78E',
          400: '#E8B954',
          500: '#D49B2A',
          600: '#B07B19',
        },
        berry: {
          500: '#E11D48',
          600: '#BE123C',
        }
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        crisp: '0 2px 8px -2px rgba(30, 18, 13, 0.05), 0 1px 2px rgba(30, 18, 13, 0.03)',
        crispHover: '0 14px 28px -10px rgba(30, 18, 13, 0.12), 0 4px 10px -4px rgba(30, 18, 13, 0.06)',
      },
    },
  },
  plugins: [],
};
