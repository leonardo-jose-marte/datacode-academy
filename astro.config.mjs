import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://cuaderno.dev',
  markdown: {
    syntaxHighlight: 'shiki',
    shikiConfig: { theme: 'github-dark' },
  },
});