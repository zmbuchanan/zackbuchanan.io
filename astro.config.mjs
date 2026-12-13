// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import { checkMarkdown, publishingChecks } from './scripts/writing-checks.mjs';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://zackbuchanan.io',
  integrations: [react(), sitemap(), publishingChecks],
  markdown: { processor: unified({ remarkPlugins: [checkMarkdown] }) },

  vite: {
    // Keep site scripts same-origin and external for the script policy in public/_headers.
    build: { assetsInlineLimit: 0 },
    plugins: [tailwindcss()]
  }
});
