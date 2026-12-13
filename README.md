# Zack Buchanan’s portfolio

An Astro and Tailwind CSS portfolio for zackbuchanan.io. Astro generates static pages and Cloudflare Workers serves the assets in `dist/`.

## Writing

Create `src/content/writing/article-slug.md`. The filename determines the permanent URL at `/writing/article-slug/`. Keep filenames lowercase and use hyphens between words.

```markdown
---
title: "Article title"
description: "One sentence describing the question and its value to readers."
category: Systems Engineering
published: "2026-12-13"
draft: true
relatedWork: [file-share]
---

Open with the question or the decision facing the reader.

## First section

Cite a source with [a descriptive phrase](https://example.org/).
```

- Choose AI Security, Cloud Security, Governance & Compliance, or Systems Engineering.
- Add optional `keywords: [PowerShell, file migration]` for topics specific to the article. The category is included automatically.
- For an optional article and sharing image, add `cover: { src: "./images/example.png", alt: "Describe what the image shows" }` to the frontmatter. Prefer a relevant landscape image at least 1,200 pixels wide. The template displays it below the byline and includes it in the article’s search and social metadata.
- Use a quoted YYYY-MM-DD publication date. Add `updated` in the same format after a substantive revision. Dates control display and sorting. Setting `draft: false` publishes on the next deployment, even with a future date.
- Optional `relatedWork` IDs are `cloud-security`, `universal-plant-services`, `sagemaker`, `file-share`, and `leader-follower`. Each ID links the two pages in both directions.
- Start headings at `##`. Three or more second-level headings generate the desktop contents list. Use fenced code blocks with a language name for highlighting.
- Place reviewed PNG, JPEG, or WebP files in `src/content/writing/images/`. Use `![Describe the example](./images/example.png)`. Keep originals with personal or confidential information outside this public repository.

Preview locally with `npm run dev -- --background`. Drafts are visible in development. Omitted draft flags default to true. A public GitHub commit exposes the source and images even when they are omitted from the deployed site.

Before committing, check screenshots, permissions, names, and sources. Set `draft: false` only after approval. Run `npm run build` to check for common credentials and internal addresses, validate published metadata and Markdown, and verify generated links, section IDs and scripts. These checks cannot identify all sensitive data or review external sources. Inspect the static build with `npm run preview`. The archive, feed, sitemap and case study links update at build time.
