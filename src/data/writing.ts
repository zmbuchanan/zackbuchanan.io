import { getCollection } from 'astro:content';
import { publishedFiles } from './writing-files';

export const writingDescription = 'Notes on AI security, cloud security, governance and compliance, and systems engineering.';

export async function getArticles() {
  if (!import.meta.env.DEV && !publishedFiles.length) return [];
  const entries = await getCollection('writing');
  return entries
    .filter(({ data }) => import.meta.env.DEV || !data.draft)
    .sort((a, b) => b.data.published.localeCompare(a.data.published) || a.id.localeCompare(b.id))
    .map(entry => ({
      entry,
      data: entry.data,
      href: `/writing/${entry.id}/`,
      minutes: Math.max(1, Math.ceil((entry.body?.match(/\S+/g)?.length ?? 0) / 220)),
    }));
}

export type Article = Awaited<ReturnType<typeof getArticles>>[number];
