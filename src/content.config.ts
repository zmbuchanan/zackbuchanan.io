import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { projects } from './data/projects';
import { directory, publishedFiles } from './data/writing-files';

const date = z.union([z.iso.date(), z.date().transform(value => value.toISOString().slice(0, 10))]);
const project = z.string().refine(id => projects.some(item => item.id === id), 'Unknown case study ID');

const writing = defineCollection({
  loader: !import.meta.env.DEV && !publishedFiles.length ? async () => [] : glob({
    base: directory,
    pattern: import.meta.env.DEV ? '*.md' : publishedFiles,
    generateId: ({ entry }) => entry.slice(0, -3),
  }),
  schema: ({ image }) => z.strictObject({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    keywords: z.array(z.string().trim().min(1)).default([]),
    cover: z.strictObject({
      src: image(),
      alt: z.string().trim().min(1),
    }).optional(),
    category: z.enum(['AI Security', 'Cloud Security', 'Governance & Compliance', 'Systems Engineering']),
    published: date,
    updated: date.optional(),
    draft: z.boolean().default(true),
    relatedWork: z.array(project).default([]),
  }).refine(data => !data.updated || data.updated >= data.published, 'Update date precedes publication'),
});

export const collections = { writing };
