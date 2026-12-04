// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Editorial review date, not the build clock: every deploy would otherwise
// claim that all 138 URLs changed. Bump this when the copy is re-checked.
const LAST_REVIEWED = new Date('2026-12-04T00:00:00.000Z');

// https://astro.build/config
export default defineConfig({
  site: 'https://senopigeon.com',
  integrations: [
    sitemap({
      serialize(item) {
        item.lastmod = LAST_REVIEWED.toISOString();
        return item;
      },
    }),
  ],
  trailingSlash: 'always',
});
