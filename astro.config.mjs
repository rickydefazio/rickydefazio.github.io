import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://rickydefazio.github.io',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
});
