/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#1a3a5c',
        'navy-light': '#e8f0f8',
        'green-win': '#166534',
        amber: '#b45309',
      },
    },
  },
  plugins: [],
}

