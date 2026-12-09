import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * News posts. One Markdown file per post and language: src/content/news/<lang>/<slug>.md.
 * `translation` is the slug of the same post in the other language (omit if there is none).
 */
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    translation: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { news };
