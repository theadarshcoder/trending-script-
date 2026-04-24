/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px -28px rgba(15, 23, 42, 0.22)',
      },
      backgroundImage: {
        glow: 'radial-gradient(circle at top, rgba(16, 185, 129, 0.18), transparent 40%)',
      },
    },
  },
  plugins: [],
};
