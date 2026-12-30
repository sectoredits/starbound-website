import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { existsSync, readdirSync } from 'node:fs';

// The News page stays out of the sitemap until the first article exists.
const hasNews = existsSync('./src/data/news') && readdirSync('./src/data/news').some((f) => f.endsWith('.json'));

export default defineConfig({
  site: 'https://starboundhfy.com',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') && (hasNews || !page.includes('/news/')), serialize: (item) => ({ ...item, lastmod: new Date().toISOString() }) })],
  build: { format: 'directory' },
  // Short links for sharing. /updates is the one to post when asking people to sign up for mission updates.
  // /careers/beginner-writer was the writer job page for a few hours on 30 Dec 2026.
  redirects: { '/updates': '/newsletter/', '/careers/beginner-writer': '/careers/writer/' },
});
