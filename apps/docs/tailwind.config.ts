import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
    '../../node_modules/nextra-theme-docs/dist/**/*.js{,ts,jsx,tsx}',
    '../../node_modules/nextra/dist/components/**/*.js{,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  darkMode: 'class',
};

export default config;

// export * from '@app/ui/tailwind.config'; -- Uncomment this line if you want to extend the UI package's Tailwind config and use its styles and components
