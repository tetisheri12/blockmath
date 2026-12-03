/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        pixel: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'monospace'],
      },
      boxShadow: {
        block: '0 4px 0 0 rgba(15, 23, 42, 0.25)',
        'block-sm': '0 2px 0 0 rgba(15, 23, 42, 0.22)',
        'block-emerald': '0 4px 0 0 #047857',
        'block-amber': '0 4px 0 0 #b45309',
        'block-sky': '0 4px 0 0 #0369a1',
        'block-violet': '0 4px 0 0 #6d28d9',
      },
    },
  },
  plugins: [],
};
