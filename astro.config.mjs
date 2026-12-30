import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mathiaspena.github.io',
  base: '/Portfolio',
  trailingSlash: 'always',
  i18n: { defaultLocale: 'en', locales: ['en', 'es'] },
});
