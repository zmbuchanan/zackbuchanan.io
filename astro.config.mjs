// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://zackbuchanan.io',
  integrations: [react()],

  vite: {
    // Keep site scripts same-origin and external for the script policy in public/_headers.
    build: { assetsInlineLimit: 0 },
    plugins: [tailwindcss()]
  }
});
