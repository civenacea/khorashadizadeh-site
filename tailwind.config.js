/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // اینجا می‌توانی رنگ‌های اختصاصی خودت را اضافه کنی
        brand: {
          blue: '#0070f3',
          dark: '#050505',
        },
      },
    },
  },
  plugins: [],
}
