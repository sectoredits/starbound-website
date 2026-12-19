import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://starboundhfy.com',
  integrations: [sitemap({ filter: (page) => !page.includes('/404'), serialize: (item) => ({ ...item, lastmod: new Date().toISOString() }) })],
  build: { format: 'directory' },
});
