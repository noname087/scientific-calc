// Tailwind settings for index.html. The page uses the prebuilt tailwind.css;
// rebuild it after changing classes (a GitHub Action does this on every push):
//   npx tailwindcss@3.4.17 -i tailwind.input.css -o tailwind.css --minify
module.exports = {
  content: ['./index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
        },
      },
    },
  },
};
