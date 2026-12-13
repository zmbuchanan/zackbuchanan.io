import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getArticles, writingDescription } from '../data/writing';

export async function GET({ site }: APIContext) {
  const articles = await getArticles();
  return rss({
    title: 'Writing by Zack Buchanan',
    description: writingDescription,
    site: new URL('/writing/', site),
    items: articles.filter(({ data }) => !data.draft).map(({ data, href }) => ({
      title: data.title,
      description: data.description,
      pubDate: new Date(data.published),
      link: new URL(href, site).href,
      categories: [data.category],
    })),
  });
}
