import { readdirSync, readFileSync } from 'node:fs';
import { parseFrontmatter } from '@astrojs/markdown-remark';

export const directory = './src/content/writing';

// Only load explicitly published files in a build. Filtering after getCollection()
// would still let the bundler copy images referenced by a draft into dist.
export const publishedFiles = readdirSync(directory)
  .filter(name => name.endsWith('.md'))
  .filter(name => {
    const { frontmatter } = parseFrontmatter(readFileSync(directory + '/' + name, 'utf8'));
    if (frontmatter.draft !== undefined && typeof frontmatter.draft !== 'boolean') {
      throw new Error(`Use a boolean draft flag in ${name}`);
    }
    if (frontmatter.cover && !/^\.\/images\/[\w-]+\.(png|jpe?g|webp)$/.test(frontmatter.cover.src)) {
      throw new Error(`Use a local cover image such as ./images/example.png in ${name}`);
    }
    return frontmatter.draft === false;
  });
