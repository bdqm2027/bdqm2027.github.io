import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://bdqm2027.github.io',
  base: process.env.BASE_PATH || '/',
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
