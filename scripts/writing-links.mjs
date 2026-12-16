/** @param {URL} site */
export function openExternalMarkdownLinks(site) {
  /** @param {import('hast').Root | import('hast').RootContent} node */
  function visit(node) {
    if (node.type === 'element' && node.tagName === 'a' && typeof node.properties.href === 'string') {
      const destination = URL.parse(node.properties.href, site);
      if (destination && ['http:', 'https:'].includes(destination.protocol) && destination.origin !== site.origin) {
        node.properties.target = '_blank';
        node.properties.rel = ['noopener'];
      }
    }
    if ('children' in node) node.children.forEach(visit);
  }

  return visit;
}
