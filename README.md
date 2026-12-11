# Zack Buchanan’s portfolio

An Astro and Tailwind CSS portfolio for zackbuchanan.io. Astro generates static pages and Cloudflare Workers serves the assets in `dist/`.

## Local development

Use Node.js 22.23.4 or later and run `npm ci` after cloning the repository. Start the development server with `npm run dev -- --background`. Use `npm run astro -- dev status` to check its address and `npm run astro -- dev stop` to stop it.

Run `npm run build` to generate the production site and `npm run preview` to view that build locally.

## Editing the portfolio

- `src/pages/index.astro` contains the homepage introduction and portrait.
- `src/pages/work.astro` contains all four Selected Work stories.
- `src/data/resume.ts` supplies the web résumé and Experience page. When updating the résumé, update this data alongside the LaTeX source in `resume/` and its compiled PDF at `public/Zack_Buchanan_Resume.pdf`.

## Cloudflare Workers

Run `npm run build` followed by `npx wrangler deploy --dry-run` to validate the static asset package locally. After authenticating with Cloudflare, `npm run deploy` builds and publishes the site using the custom domain in `wrangler.jsonc`.
