/** @type {import('tailwindcss').Config} */
export default {
  // Scan the entry HTML and every JS/JSX source so JIT generates all utility
  // classes used across pages and shared components.
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Brand palette. NOTE: throughout the site these colors are applied via
      // inline `style={{ ... }}` (e.g. backgroundColor: '#0B1220'), so they are
      // never subject to Tailwind purge. They are mirrored here as named
      // utilities (bg-navy / text-accent / bg-soft) for future use.
      colors: {
        navy: '#0B1220',
        accent: '#2F80ED',
        soft: '#F5F6F8',
      },
    },
  },
  // Resilience safelist: these utilities are applied conditionally (inside
  // ternaries/template literals). They already appear as literal strings in the
  // source so JIT picks them up, but they are listed here so a future refactor
  // that builds class names dynamically won't silently drop them.
  safelist: [
    'bg-navy', 'bg-accent', 'bg-soft', 'text-navy', 'text-accent',
    'font-bold', 'text-gray-400',
    'rotate-180', 'rotate-90',
    'md:flex-row', 'md:flex-row-reverse',
    'max-h-96', 'max-h-0',
  ],
  plugins: [],
};
