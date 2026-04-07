import { defineCollection, z } from 'astro:content';

const articleSchema = z.object({
  title: z.string(),
  section: z.enum(['skydda-dig', 'tank-kritiskt', 'forsta-ai']),
  order: z.number(),
  description: z.string(),
  infografik: z.string().optional(),
  draft: z.boolean().default(true),
  lastUpdated: z.date(),
});

export const collections = {
  'skydda-dig': defineCollection({ type: 'content', schema: articleSchema }),
  'tank-kritiskt': defineCollection({ type: 'content', schema: articleSchema }),
  'forsta-ai': defineCollection({ type: 'content', schema: articleSchema }),
};
