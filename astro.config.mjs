import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://starboundhfy.com',
  integrations: [sitemap({ filter: (page) => !page.includes('/404'), serialize: (item) => ({ ...item, lastmod: new Date().toISOString() }) })],
  build: { format: 'directory' },
  // Short links for sharing. /updates is the one to post when asking people to sign up for mission updates.
  redirects: { '/updates': '/newsletter/' },
});
