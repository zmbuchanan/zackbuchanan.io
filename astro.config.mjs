// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import { checkMarkdown, publishingChecks } from './scripts/writing-checks.mjs';
import { openExternalMarkdownLinks } from './scripts/writing-links.mjs';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

const site = new URL('https://zackbuchanan.io');

// https://astro.build/config
export default defineConfig({
  site: site.origin,
  integrations: [react(), sitemap(), publishingChecks],
  markdown: {
    processor: unified({
      remarkPlugins: [checkMarkdown],
      rehypePlugins: [[openExternalMarkdownLinks, site]],
    }),
  },

  vite: {
    // Keep site scripts same-origin and external for the script policy in public/_headers.
    build: { assetsInlineLimit: 0 },
    plugins: [tailwindcss()]
  }
});
