import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { relative } from 'node:path';
import { parse } from 'parse5';

const source = new URL('../src/content/writing/', import.meta.url);
const sensitive = [
  /-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----/,
  /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/,
  /\b(?:gh[pousr]_|github_pat_|sk-(?:proj-)?)[\w-]{20,}/,
  /https?:\/\/[^/\s]+:[^/\s]+@/i,
  /\b(?:password|api[_-]?key|client[_-]?secret|access[_-]?token)\s*["']?\s*[:=]\s*["']?[\w+/.-]{8,}/i,
  /\b(?:10|127)\.\d{1,3}\.\d{1,3}\.\d{1,3}\b|\b(?:192\.168|172\.(?:1[6-9]|2\d|3[01])|169\.254)\.\d{1,3}\.\d{1,3}\b/,
  /\b(?:localhost|[\w.-]+\.(?:corp|internal|local))\b/i,
];

function checkSources() {
  const root = fileURLToPath(source);
  for (const path of readdirSync(root, { recursive: true, withFileTypes: true })) {
    const name = path.name;
    const folder = relative(root, path.parentPath);
    if (path.isDirectory() || name === '.gitkeep') continue;
    if (path.isFile() && folder === 'images' && /^[\w-]+\.(png|jpe?g|webp)$/.test(name)) continue;
    if (!path.isFile() || !/^[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(name) || folder) {
      throw new Error('Writing accepts lowercase article-slug.md files and local images only.');
    }
    readFileSync(new URL(name, source), 'utf8').split(/\r?\n/).forEach((line, index) => {
      if (sensitive.some(pattern => pattern.test(line))) {
        throw new Error(`${name} line ${index + 1} may contain a credential or internal address. Review it before committing.`);
      }
    });
  }
}

// Check the parsed nodes so fenced examples remain literal and link definitions are covered.
export function checkMarkdown() {
  return (tree, file) => {
    function visit(node) {
      const fail = message => file.fail(message, node);
      if (node.type === 'html') fail('Use Markdown instead of raw HTML.');
      if (node.type === 'heading' && node.depth === 1) fail('The page supplies the title. Start with ##.');
      if (node.type === 'imageReference') fail('Use inline Markdown images with a local path.');
      if (node.type === 'image' && (!node.alt?.trim() || !/^\.\/images\/[\w-]+\.(png|jpe?g|webp)$/.test(node.url))) {
        fail('Images require alt text and a local path such as ./images/example.png.');
      }
      if (node.type === 'link' || node.type === 'definition') {
        const url = node.url;
        const internal = /^(?:#|\/(?!\/))/.test(url);
        if (!url || /[\s\\\u0000-\u001f]/.test(url) ||
          (!internal && (!/^https:\/\//i.test(url) || !URL.canParse(url) || new URL(url).username || new URL(url).password))) {
          fail('Use a site path, a section anchor or an HTTPS link without credentials.');
        }
      }
      node.children?.forEach(visit);
    }
    visit(tree);
  };
}

function linkText(node) {
  if (node.nodeName === '#text') return node.value;
  if (node.tagName === 'img') return node.attrs.find(attr => attr.name === 'alt')?.value ?? '';
  return node.childNodes?.map(linkText).join(' ') ?? '';
}

function checkOutput(dir, site) {
  const files = new Set(readdirSync(dir, { recursive: true }).map(file => '/' + file.replaceAll('\\', '/')));
  const pages = new Map();
  const links = [];
  const titles = new Set();
  const descriptions = new Set();
  for (const file of files) {
    if (!file.endsWith('.html')) continue;
    const page = file.replace(/\/index\.html$/, '/');
    const ids = new Set();
    const canonical = new URL(page, site).href;
    let schema;
    let title, description, canonicalLink;
    pages.set(page, ids);
    function visit(node) {
      const attrs = Object.fromEntries((node.attrs ?? []).map(attr => [attr.name, attr.value]));
      if (node.tagName === 'title' && node.parentNode.tagName === 'head') title = node.childNodes[0]?.value.trim();
      if (node.tagName === 'meta' && attrs.name === 'description') description = attrs.content?.trim();
      if (node.tagName === 'link' && attrs.rel === 'canonical') canonicalLink = attrs.href;
      if (attrs.id) {
        if (ids.has(attrs.id)) throw new Error(`Duplicate ID on ${page}: ${attrs.id}`);
        ids.add(attrs.id);
      }
      if (node.tagName === 'script') {
        // Allow only the inert, parseable JSON-LD block alongside the bundled scripts.
        if (attrs.type === 'application/ld+json' && !('src' in attrs)) {
          schema = JSON.parse(node.childNodes[0].value);
          if (schema['@context'] !== 'https://schema.org' || !Array.isArray(schema['@graph'])) {
            throw new Error(`Invalid Schema.org data on ${page}`);
          }
        } else if (!attrs.src?.startsWith('/_astro/')) {
          throw new Error(`Unexpected inline or external script on ${page}`);
        }
      }
      if (node.tagName === 'a') {
        const label = linkText(node).trim().replace(/\s+/g, ' ');
        if (!attrs.href?.trim() || !label || /^(click here|here|read more|learn more|this link)$/i.test(label)) {
          throw new Error(`Use descriptive link text and a destination on ${page} (${attrs.href ?? 'missing URL'})`);
        }
      }
      if (node.tagName === 'img' && (!attrs.alt?.trim() || !attrs.width || !attrs.height)) {
        throw new Error(`Image needs alt text and dimensions on ${page}: ${attrs.src}`);
      }
      const sources = attrs.srcset?.split(',').map(src => src.trim().split(/\s+/)[0]) ?? [];
      const preview = attrs.property === 'og:image' ? attrs.content : undefined;
      for (const target of [attrs.href, attrs.src, preview, ...sources]) {
        if (!target) continue;
        const url = new URL(target, new URL(page, site));
        if (url.origin === site.origin) links.push({ page, url });
      }
      node.childNodes?.forEach(visit);
    }
    visit(parse(readFileSync(new URL(file.slice(1), dir), 'utf8')));
    if (page === '/404.html') continue;
    if (!title || !description || titles.has(title) || descriptions.has(description)) {
      throw new Error(`Provide a unique title and description for ${page}`);
    }
    titles.add(title);
    descriptions.add(description);
    const pageData = schema?.['@graph'].find(entity => entity['@id'] === canonical + '#webpage');
    if (canonicalLink !== canonical || pageData?.url !== canonical || pageData.name !== title || pageData.description !== description) {
      throw new Error(`Check canonical URL and Schema.org page metadata for ${page}`);
    }
  }
  for (const { page, url } of links) {
    const path = decodeURIComponent(url.pathname);
    if (pages.has(path)) {
      if (!url.hash || pages.get(path).has(decodeURIComponent(url.hash.slice(1)))) continue;
    } else if (files.has(path)) continue;
    throw new Error(`Broken link on ${page}: ${url.pathname}${url.hash}`);
  }
}

let site;
/** @type {import('astro').AstroIntegration} */
export const publishingChecks = {
  name: 'writing-checks',
  hooks: {
    'astro:config:setup': checkSources,
    'astro:config:done': ({ config }) => { site = new URL(config.site); },
    'astro:build:done': ({ dir }) => checkOutput(dir, site),
  },
};
